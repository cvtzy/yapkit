import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';

const root = new URL('../',import.meta.url);
const read = path => readFile(new URL(path,root),'utf8');
const write = (path,data) => writeFile(new URL(path,root),data);
const files = (await readdir(new URL('themes/',root))).filter(x=>x.endsWith('.css')).sort();
const legacy = Object.fromEntries(await Promise.all(files.map(async file=>[file,await read('themes/'+file)])));
const [panel,catalog,runtime,notch] = await Promise.all(['panel.css','catalog.js','runtime.js','notch.js'].map(name=>read('src/'+name)));
const bundle = `// YapKit by cvtzy. See NOTICE and LICENSE.
(() => {
  if (location.protocol !== 'https:' || !['yapin.gg','www.yapin.gg'].includes(location.hostname) || document.querySelector('yapkit-ui')) return;
  const PANEL_CSS = ${JSON.stringify(panel)};
  const LEGACY_THEMES = ${JSON.stringify(legacy)};
  ${catalog}
  ${runtime}
  ${notch}
  syncFields();
})();
`;
await mkdir(new URL('release/',root),{recursive:true});
await write('release/yapkit.js',bundle);
await write('release/preload.cjs',`window.addEventListener('DOMContentLoaded',()=>{\nconst desktopAsk = request => require('electron').ipcRenderer.invoke('yapkit:ask',request);\n${bundle}\n},{once:true});\n`);
const sha384 = createHash('sha384').update(bundle).digest('base64');
await write('release/update.json',JSON.stringify({sha384},null,2)+'\n');
const loader = await read('scripts/bookmarklet.js');
await write('release/bookmarklet.txt','javascript:'+encodeURIComponent(loader.trim())+'\n');
