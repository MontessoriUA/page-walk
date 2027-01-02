const MOST = 'http://127.0.0.1:' + (process.env.MC_MOST || 9490), MEDL = 'http://127.0.0.1:' + (+(process.env.MC_MOST || 9490) + 1);
const D = {
  chrome: () => require('@playwright/test').chromium.launch({ channel: 'chrome', args: ['--mute-audio', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'], ignoreDefaultArgs: ['--hide-scrollbars', '--disable-back-forward-cache'] }),
  edge: () => require('@playwright/test').chromium.launch({ channel: 'msedge', args: ['--mute-audio', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'], ignoreDefaultArgs: ['--hide-scrollbars', '--disable-back-forward-cache'] }),
  ff: () => require('@playwright/test').firefox.launch({ firefoxUserPrefs: { 'media.volume_scale': '0' }, proxy: { server: 'http://127.0.0.1:1', bypass: '127.0.0.1' } }),
  wk27: () => require('@playwright/test').webkit.launch({ proxy: { server: 'http://127.0.0.1:1', bypass: '127.0.0.1' } }),
  cr138: () => require('pw153').chromium.launch({ channel: 'chromium', args: ['--mute-audio', '--host-resolver-rules=MAP * ~NOTFOUND , EXCLUDE 127.0.0.1'], ignoreDefaultArgs: ['--hide-scrollbars', '--disable-back-forward-cache'] }),
};
const otkr = new Map();
const brauzer = d => { if (!otkr.has(d)) otkr.set(d, D[d]()); return otkr.get(d); };
async function vkladka(st, dop = {}) {
  const b = await brauzer(st.dv); const o = { viewport: { width: st.w, height: st.h }, deviceScaleFactor: st.dpr, locale: 'ru-RU', ...(st.ua ? { userAgent: st.ua } : {}), ...(st.mob ? { hasTouch: true } : {}), ...dop };
  if (st.mob && st.dv !== 'ff') o.isMobile = true;
  const c = await b.newContext(o); c.setDefaultTimeout(15000);
  return c;
}
const zakryt = async () => { for (const b of otkr.values()) try { await (await b).close(); } catch (e) { } otkr.clear(); };
module.exports = { MOST, MEDL, vkladka, brauzer, zakryt, DVIZHKI: Object.keys(D) };
