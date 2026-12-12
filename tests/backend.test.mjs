import test from 'node:test';
import assert from 'node:assert/strict';
import { createHandler } from '../supabase/functions/quiz-reports/handler.mjs';
const OWNER = '11111111-1111-4111-8111-111111111111', OTHER = '22222222-2222-4222-8222-222222222222';
const ID = 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
const answers = Array(25).fill(2);
const base = 'https://test.supabase.co';
function request(body, token = 'aaa.bbb.ccc', origin = 'https://liuxinl-ai.github.io') {
  return new Request(base + '/functions/v1/quiz-reports', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token, Origin: origin }, body: JSON.stringify(body) });
}
function fixture({ authStatus = 200, databaseStatus = 200 } = {}) {
  const calls = [], rows = new Map();
  let lastBody;
  const fetcher = async (input, options) => {
    const url = new URL(input); calls.push({ url, options });
    if (url.pathname === '/auth/v1/user') return Response.json({ id: OWNER }, { status: authStatus });
    if (databaseStatus !== 200) return Response.json({ message: 'report_rate_limit' }, { status: databaseStatus });
    if (url.pathname.includes('/rpc/save_quiz_report')) {
      assert.equal(options.headers.apikey, 'private-server-key');
      const b = JSON.parse(options.body); lastBody = b;
      const row = rows.get(b.p_fingerprint) || { id: ID, user_id: b.p_user_id, quiz_version: b.p_quiz_version, primary_type: b.p_primary_type, secondary_type: b.p_secondary_type, scores: b.p_scores, percentages: b.p_percentages, decision_bonus_used: b.p_decision_bonus_used, created_at: '2026-12-09T05:00:00Z' };
      rows.set(b.p_fingerprint, row); return Response.json([row]);
    }
    assert.equal(url.searchParams.get('user_id'), 'eq.' + OWNER, 'explicitly scoped to verified owner');
    assert.equal(options.headers.Authorization, 'Bearer aaa.bbb.ccc', 'RLS request uses caller token');
    if (options.method === 'DELETE') return Response.json([]); // Other owner's report is invisible.
    return Response.json([...rows.values()].filter(r => r.user_id === OWNER));
  };
  return { handler: createHandler({ url: base, publicKey: 'public-key', serviceKey: 'private-server-key', origins: ['https://liuxinl-ai.github.io'], fetcher }), calls, rows, get lastBody() { return lastBody; } };
}

test('reject malformed input before contacting the database', async () => {
  const f = fixture();
  for (const body of [null, [], {}, { action: 'save', version: 1, answers }, { action: 'save', version: 3, answers: Array(24).fill(1) }, { action: 'save', version: 3, answers: Array(25).fill('1') }, { action: 'delete', id: 'bad-id' }]) {
    assert.equal((await f.handler(request(body))).status, 400);
  }
  assert.equal(f.calls.length, 0);
  assert.equal((await f.handler(request({ action: 'list', padding: 'x'.repeat(5000) }))).status, 413);
});

test('requires verified identity; origin and forged credentials cannot grant access', async () => {
  const f = fixture();
  assert.equal((await f.handler(request({ action: 'list' }, 'sb_publishable_fake'))).status, 401);
  assert.equal((await f.handler(request({ action: 'list' }, 'aaa.bbb.ccc', 'https://evil.example'))).status, 403);
  assert.equal(f.calls.length, 0);
  const denied = fixture({ authStatus: 401 });
  assert.equal((await denied.handler(request({ action: 'list' }))).status, 401);
  assert.equal(denied.calls.length, 1);
});

test('server recomputes scores, derives owner and returns no answers or credentials', async () => {
  const f = fixture();
  const body = { action: 'save', version: 3, answers, user_id: OTHER, scores: { gravity: 999999 }, primary_type: 'gravity' };
  const response = await f.handler(request(body));
  assert.equal(response.status, 200);
  const result = await response.json();
  const expected = globalThis.FeelingQuiz.calculate(answers);
  assert.equal(result.report.primary_type, expected.primary.id);
  assert.equal(result.report.secondary_type, expected.secondary.id);
  assert.equal(f.lastBody.p_secondary_type, expected.secondary.id);
  assert.notEqual(result.report.primary_type, result.report.secondary_type);
  assert.equal(f.calls.at(-1).url.pathname, '/rest/v1/rpc/save_quiz_report_v3');
  assert.equal(f.lastBody.p_user_id, OWNER);
  assert.deepEqual(result.report.scores, Object.fromEntries(expected.ranked.map(t => [t.id, t.score])));
  assert.ok(!JSON.stringify(f.lastBody).includes('answers'));
  assert.ok(!JSON.stringify(result).includes('private-server-key'));
  assert.equal(result.report.user_id, undefined);
  const again = await (await f.handler(request(body))).json();
  assert.equal(result.report.id, again.report.id);
  assert.equal(f.rows.size, 1);
});

test('old 36-question clients can still save and appear alongside new reports', async () => {
  const f = fixture(), oldAnswers = Array(36).fill(2);
  const old = await (await f.handler(request({ action: 'save', version: 2, answers: oldAnswers }))).json();
  assert.equal(old.report.quiz_version, 2);
  assert.equal(Object.keys(old.report.percentages).length, 12);
  assert.equal(f.calls.at(-1).url.pathname, '/rest/v1/rpc/save_quiz_report');
  assert.equal('p_secondary_type' in f.lastBody, false);
  assert.equal(old.report.primary_type, globalThis.FeelingQuizLegacy.calculate(oldAnswers).primary.id);
  const current = await (await f.handler(request({ action: 'save', version: 3, answers }))).json();
  assert.equal(current.report.quiz_version, 3);
  assert.equal(Object.keys(current.report.percentages).length, 20);
  assert.equal(f.rows.size, 2);
  const history = await (await f.handler(request({ action: 'list' }))).json();
  assert.deepEqual(history.reports.map(r => r.quiz_version), [2, 3]);
});

test('history and delete use verified owner and caller-scoped RLS', async () => {
  const f = fixture();
  await f.handler(request({ action: 'save', version: 3, answers }));
  assert.equal((await (await f.handler(request({ action: 'list', user_id: OTHER }))).json()).reports.length, 1);
  assert.deepEqual(await (await f.handler(request({ action: 'delete', id: ID, user_id: OTHER }))).json(), { deleted: false });
});

test('rate limit and upstream failure are bounded and do not leak backend detail', async () => {
  assert.equal((await fixture({ databaseStatus: 400 }).handler(request({ action: 'save', version: 3, answers }))).status, 429);
  const failure = await fixture({ authStatus: 503 }).handler(request({ action: 'list' }));
  assert.equal(failure.status, 503);
  assert.deepEqual(await failure.json(), { error: 'authentication_failed' });
});
