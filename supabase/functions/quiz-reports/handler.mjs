import './quiz-v2.js';
import './quiz-data.js';

const quizzes = new Map([[2, globalThis.FeelingQuizLegacy], [3, globalThis.FeelingQuiz]]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FIELDS = 'id,quiz_version,primary_type,secondary_type,scores,percentages,decision_bonus_used,created_at';

export function createHandler({ url, publicKey, serviceKey, origins = [], fetcher = fetch }) {
  const allowed = new Set(origins);
  return async function handler(request) {
    const origin = request.headers.get('Origin');
    const cors = {
      'Access-Control-Allow-Origin': origin && allowed.has(origin) ? origin : (allowed.size ? 'null' : '*'),
      'Access-Control-Allow-Headers': 'authorization, apikey, content-type, x-client-info',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Max-Age': '86400', Vary: 'Origin', 'Cache-Control': 'no-store'
    };
    const reply = (status, body) => Response.json(body, { status, headers: cors });
    if (origin && allowed.size && !allowed.has(origin)) return reply(403, { error: 'origin_denied' });
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return reply(405, { error: 'method_not_allowed' });
    const authorization = request.headers.get('Authorization') || '';
    if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(authorization)) return reply(401, { error: 'authentication_required' });
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply(415, { error: 'json_required' });
    if (Number(request.headers.get('Content-Length')) > 4096) return reply(413, { error: 'body_too_large' });
    let body;
    try {
      // Cap actual streamed bytes too; do not trust Content-Length.
      const reader = request.body?.getReader(); let size = 0, parts = [];
      if (!reader) return reply(400, { error: 'invalid_body' });
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        size += value.byteLength;
        if (size > 4096) { await reader.cancel(); return reply(413, { error: 'body_too_large' }); }
        parts.push(value);
      }
      const bytes = new Uint8Array(size); let offset = 0;
      for (const part of parts) { bytes.set(part, offset); offset += part.byteLength; }
      body = JSON.parse(new TextDecoder().decode(bytes));
    } catch { return reply(400, { error: 'invalid_body' }); }
    if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(400, { error: 'invalid_body' });
    if (!['save', 'list', 'delete'].includes(body.action)) return reply(400, { error: 'invalid_action' });
    const Q = quizzes.get(body.version);
    if (body.action === 'save' && (!Q || !Array.isArray(body.answers) || body.answers.length !== Q.questions.length || !body.answers.every((v, i) => Q.isValidAnswer(i, v)))) {
      return reply(400, { error: 'invalid_answers' });
    }
    if (body.action === 'delete' && !UUID.test(body.id)) return reply(400, { error: 'invalid_id' });
    try {
      // Auth server verifies the actual user token. Never trust a decoded JWT or a client-supplied user_id.
      const auth = await fetcher(url + '/auth/v1/user', { headers: { apikey: publicKey, Authorization: authorization }, signal: AbortSignal.timeout(10000) });
      if (!auth.ok) return reply(auth.status >= 500 ? 503 : 401, { error: 'authentication_failed' });
      const user = await auth.json();
      if (!UUID.test(user.id)) return reply(401, { error: 'authentication_failed' });
      const headers = { apikey: publicKey, Authorization: authorization, 'Content-Type': 'application/json' };
      if (body.action === 'list') {
        const response = await fetcher(url + '/rest/v1/quiz_reports?select=' + FIELDS + '&user_id=eq.' + user.id + '&order=created_at.desc&limit=30', { headers, signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw Error('database');
        return reply(200, { reports: await response.json() });
      }
      if (body.action === 'delete') {
        const response = await fetcher(url + '/rest/v1/quiz_reports?id=eq.' + body.id + '&user_id=eq.' + user.id + '&select=id', { method: 'DELETE', headers: { ...headers, Prefer: 'return=representation' }, signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw Error('database');
        const removed = await response.json();
        return reply(200, { deleted: removed.length > 0 });
      }
      const result = Q.calculate(body.answers);
      const fingerprintBytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(JSON.stringify([Q.version, body.answers])));
      const fingerprint = Array.from(new Uint8Array(fingerprintBytes), v => v.toString(16).padStart(2, '0')).join('');
      // Store only the independently calculated summary. Raw choices are not persisted or logged.
      const response = await fetcher(url + '/rest/v1/rpc/' + (Q.version === 3 ? 'save_quiz_report_v3' : 'save_quiz_report'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: serviceKey, Authorization: 'Bearer ' + serviceKey },
        body: JSON.stringify({
          p_user_id: user.id, p_quiz_version: Q.version, p_primary_type: result.primary.id,
          ...(Q.version === 3 ? { p_secondary_type: result.secondary.id } : {}),
          p_scores: Object.fromEntries(result.ranked.map(t => [t.id, t.score])),
          p_percentages: Object.fromEntries(result.ranked.map(t => [t.id, t.percent])),
          p_decision_bonus_used: result.decisionBonusUsed, p_fingerprint: fingerprint
        }), signal: AbortSignal.timeout(10000)
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        if (error.message === 'report_rate_limit') return reply(429, { error: 'report_rate_limit' });
        throw Error('database');
      }
      const rows = await response.json(), row = rows[0];
      if (!row || row.user_id !== user.id) throw Error('database');
      const report = Object.fromEntries(FIELDS.split(',').map(field => [field, row[field]]));
      return reply(200, { report });
    } catch {
      // Avoid returning tokens, raw answers, SQL errors, or credentials to the client.
      return reply(503, { error: 'temporarily_unavailable' });
    }
  };
}
