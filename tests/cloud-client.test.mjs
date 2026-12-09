import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFile } from 'node:fs/promises';
const code = await readFile(new URL('../web/cloud.js', import.meta.url), 'utf8');
function client(fetcher, saved = {}) {
  const data = new Map(Object.entries(saved));
  const context = {
    window: { FEELING_CONFIG: { supabaseUrl: 'https://test.supabase.co', supabaseKey: 'sb_publishable_public' } },
    navigator: {}, FeelingQuiz: { version: 2 }, AbortSignal, Date,
    localStorage: { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) }, fetch: fetcher
  };
  vm.runInNewContext(code, context); return context.window.FeelingCloud;
}

test('loading the quiz and reading empty history make no backend or anonymous signup request', async () => {
  let calls = 0;
  const api = client(() => { calls++; throw Error('offline'); });
  assert.equal(api.enabled, true);
  assert.equal(calls, 0);
  assert.equal((await api.list()).reports.length, 0);
  assert.equal(calls, 0);
});

test('cloud network failure is explicit and does not retry or erase browser progress', async () => {
  let calls = 0;
  const api = client(() => { calls++; throw Error('offline'); });
  await assert.rejects(api.save(Array(36).fill(0)), /仍可继续答题并保存结果卡/);
  assert.equal(calls, 1);
});

test('only explicit save creates an anonymous identity and passes a user JWT to the function', async () => {
  const calls = [];
  const api = client(async (url, options) => {
    calls.push({ url, options });
    if (url.endsWith('/signup')) return Response.json({ access_token: 'user.jwt.signature', refresh_token: 'private-refresh', expires_in: 3600 });
    return Response.json({ report: { id: 'example' } });
  });
  const answers = Array(36).fill(3);
  await api.save(answers); await api.save(answers);
  assert.equal(calls.filter(c => c.url.endsWith('/signup')).length, 1);
  assert.equal(calls[1].options.headers.Authorization, 'Bearer user.jwt.signature');
  assert.equal(JSON.parse(calls[1].options.body).action, 'save');
});

test('failed refresh preserves the existing identity instead of replacing it and hiding history', async () => {
  const calls = [];
  const api = client(async url => { calls.push(url); return Response.json({ error: 'unavailable' }, { status: 503 }); }, {
    'feeling-cloud-session-v1:https://test.supabase.co': JSON.stringify({ access_token: 'old', refresh_token: 'keep-this', expires_at: 1 })
  });
  await assert.rejects(api.list());
  assert.equal(calls.length, 1);
  assert.ok(calls[0].includes('grant_type=refresh_token'));
  assert.ok(!calls.some(c => c.endsWith('/signup')));
});
