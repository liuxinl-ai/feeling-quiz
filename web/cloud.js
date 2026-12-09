(function () {
  'use strict';
  const config = window.FEELING_CONFIG || {};
  const base = String(config.supabaseUrl || '').replace(/\/$/, '');
  const key = config.supabaseKey || '';
  const enabled = /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(base) && Boolean(key);
  const storageKey = 'feeling-cloud-session-v1:' + base;
  let session = null, pendingSession = null;
  try { session = JSON.parse(localStorage.getItem(storageKey)); } catch {}

  async function jsonRequest(path, body, token) {
    let response;
    try {
      response = await fetch(base + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: key, ...(token ? { Authorization: 'Bearer ' + token } : {}) },
        body: JSON.stringify(body), signal: AbortSignal.timeout(15000), cache: 'no-store', credentials: 'omit'
      });
    } catch { throw new Error('暂时连接不上云端，你仍可继续答题并保存结果卡。'); }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(response.status === 429 ? '操作较频繁，请稍后再试。' : '云端暂不可用，请稍后再试。本地结果已保留。');
      error.status = response.status;
      throw error;
    }
    return data;
  }

  function keepSession(value) {
    if (!value.access_token || !value.refresh_token) throw new Error('云端身份建立失败，请稍后再试。');
    session = { access_token: value.access_token, refresh_token: value.refresh_token, expires_at: value.expires_at || Math.floor(Date.now() / 1000) + value.expires_in };
    try { localStorage.setItem(storageKey, JSON.stringify(session)); }
    catch { throw new Error('浏览器未允许保存云端凭证，请先允许本地存储；答题功能仍可使用。'); }
    return session;
  }

  async function getSession(create) {
    if (!enabled) throw new Error('云端备份尚未启用，答题和结果卡可以正常使用。');
    if (session?.access_token && session.expires_at > Date.now() / 1000 + 60) return session;
    if (!session?.refresh_token && !create) return null;
    if (!pendingSession) {
      // Never silently create a new identity if an existing refresh fails: that would hide old reports.
      pendingSession = (session?.refresh_token
        ? jsonRequest('/auth/v1/token?grant_type=refresh_token', { refresh_token: session.refresh_token })
        : jsonRequest('/auth/v1/signup', { data: {} }))
        .then(keepSession).finally(() => { pendingSession = null; });
    }
    return pendingSession;
  }

  async function call(body, create = false) {
    const identity = await getSession(create);
    if (!identity) return { reports: [] };
    try { return await jsonRequest('/functions/v1/quiz-reports', body, identity.access_token); }
    catch (error) {
      if (error.status !== 401) throw error;
      session.expires_at = 0;
      const refreshed = await getSession(false);
      return jsonRequest('/functions/v1/quiz-reports', body, refreshed.access_token);
    }
  }

  window.FeelingCloud = Object.freeze({
    enabled,
    save: answers => call({ action: 'save', version: FeelingQuiz.version, answers }, true),
    list: () => call({ action: 'list' }),
    remove: id => call({ action: 'delete', id })
  });

  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(() => {}));
  }
  if (config.icpNumber) {
    const footer = document.querySelector('.site-footer');
    const link = document.createElement('a');
    link.href = 'https://beian.miit.gov.cn/'; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.textContent = config.icpNumber; footer.append(link);
  }
})();
