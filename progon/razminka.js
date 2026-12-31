const son = ms => new Promise(r => setTimeout(r, ms));
module.exports = async (k, met, port) => { const B = 'http://' + (process.env.MC_BS ? 'bs-local.com' : '127.0.0.1') + ':' + port, otk = () => require('./ruki_bs.js')(k, { met, nazv: k.id }); let r = await otk(); if (process.env.MC_BS) return r;
  for (let p = 0; p < 4; p++) try { await r.otkryt(B + '/__kontrol?knopka'); await son(1500); for (let n = 0, q = 0; n < 14 && q < 3; n++) { const a = await r.js(() => [window.__n, innerWidth]); await r.nazhat(a[1] - 37, 29); await son(1000); q = await r.js(() => window.__n) > a[0] ? q + 1 : 0; } return r; }
    catch (e) { console.log('разминка:', e.message.slice(0, 90)); if (p === 3) throw e; await r.zakryt().catch(() => 0); await son(3000); r = await otk(); } };
