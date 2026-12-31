const os = require('os'), fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const papki = port => { try { const k = JSON.parse(fs.readFileSync(path.join(os.homedir(), 'kamerton/kody.json'), 'utf8'))[port]; return k ? path.join(os.homedir(), 'mc-work', k) : null; } catch (e) { return null; } };
const poPapke = p => { try { const g = (...a) => execFileSync('git', ['-C', p, ...a], { encoding: 'utf8' }).trim(); return g('rev-parse', 'HEAD^{tree}') + (g('status', '--porcelain', '--untracked-files=no') ? '+' : ''); } catch (e) { return null; } };
const stenda = port => { const p = papki(String(port)); return p ? poPapke(p) : null; };
const derevo = async port => { try { const r = await fetch(`http://127.0.0.1:${port}/__derevo`); if (r.ok) { const j = await r.json(); return j.derevo; } } catch (e) { } return stenda(port); };
module.exports = { derevo, stenda };
if (require.main === module) (async () => { for (const p of process.argv.slice(2)) console.log(p, await derevo(p)); })();
