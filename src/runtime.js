const key = 'yapkit.rebuild.preferences';
const all = [ ['center-notch','Dynamic Notch','Quick tools','Top clock, saved YapKit chats, calendar notes, and call navigation'], ...cssPlugins, ...actionPlugins];
const range = {size:[12,25,15], line:[12,22,15], radius:[0,24,8], opacity:[0,100,45], duration:[0,600,220], offset:[0,40,0], spacing:[0,20,0], saturation:[0,160,100]};
const fonts = {default:'inherit', system:'system-ui,sans-serif', round:'ui-rounded,system-ui,sans-serif', mono:'ui-monospace,monospace', serif:'Georgia,serif', verdana:'Verdana,sans-serif'};
const tabs = ['plugins','look','profile','developer','credits'];
const colors = ['accent','surface','panel','text'];
const defaults = {theme:'',font:'default',side:'right',background:'',enabled:[],custom:[],calendarNotes:{},motion:'soft',notch:'label',tab:'plugins',category:'',enabledOnly:false,...Object.fromEntries(Object.entries(range).map(([id,[,,v]])=>[id,v]))};
const color = value => typeof value === 'string' && /^#[a-f\d]{6}$/i.test(value);
function imageURL(value) {
  if (typeof value !== 'string' || value.length > 1400000) return '';
  if (/^data:image\/(png|jpeg|webp|gif|avif);base64,[\da-z+/=]+$/i.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return '';
    if (url.hostname === 'github.com') {
      const file = url.pathname.match(/^\/([^/]+)\/([^/]+)\/blob\/(.+)$/);
      if (file) return 'https://raw.githubusercontent.com/' + file.slice(1).join('/');
    }
    return url.href;
  } catch { return ''; }
}
const pluginTargets = {message:'.messages .msg',text:'.messages .msg-text',composer:'.app .composer-box',sidebar:'.app aside.sidebar',media:'.messages .msg-image'};
const pluginProperties = {
  color: value => color(value),
  'background-color': value => color(value),
  'border-radius': value => /^([0-9]|[1-3][0-9]|40)px$/.test(value),
  'font-weight': value => /^[1-9]00$/.test(value),
  'letter-spacing': value => /^(0|[1-3])px$/.test(value),
  'opacity': value => /^(0(\.[1-9])?|1)$/.test(value),
};
function parsePlugin(input) {
  if (!input || typeof input !== 'object' || typeof input.name !== 'string' ||
      !input.name.trim() || input.name.length > 48 || !Object.hasOwn(pluginTargets,input.target) ||
      !Object.hasOwn(pluginProperties,input.property) || typeof input.value !== 'string' ||
      !pluginProperties[input.property](input.value)) throw Error('Use a name, supported target and property, and a valid value.');
  return {name:input.name.trim(),target:input.target,property:input.property,value:input.value,enabled:input.enabled !== false};
}
function normalize(input) {
  const p = {...defaults};
  if (!input || typeof input !== 'object') return p;
  if (Object.hasOwn(palettes,input.theme) || Object.hasOwn(LEGACY_THEMES,input.theme)) p.theme = input.theme;
  if (Object.hasOwn(fonts,input.font)) p.font = input.font;
  if (input.side === 'left') p.side = 'left';
  if (tabs.includes(input.tab)) p.tab = input.tab;
  if (all.some(plugin => plugin[2] === input.category)) p.category = input.category;
  p.enabledOnly = input.enabledOnly === true;
  p.calendarNotes = Object.fromEntries(Object.entries(input.calendarNotes || {}).slice(0,366)
    .filter(([date,note])=>/^\d{4}-\d{2}-\d{2}$/.test(date) && typeof note === 'string' && note.length <= 140));
  p.background = imageURL(input.background);
  for (const id of colors) if (color(input[id])) p[id] = input[id];
  for (const [id,[min,max]] of Object.entries(range)) {
    if (Number.isInteger(input[id])) p[id] = Math.min(max,Math.max(min,input[id]));
  }
  p.enabled = all.filter(([id]) => Array.isArray(input.enabled) && input.enabled.includes(id)).map(([id])=>id);
  if (['off','soft','spring'].includes(input.motion)) p.motion = input.motion;
  if (input.notch === 'icon') p.notch = 'icon';
  if (Array.isArray(input.custom)) {
    p.custom = input.custom.slice(0,40).flatMap(item => {
      try { return [parsePlugin(item)]; } catch { return []; }
    });
  }
  return p;
}
let prefs = normalize();
try { prefs = normalize(JSON.parse(localStorage.getItem(key))); } catch {}
const active = id => prefs.enabled.includes(id);
const root = document.createElement('yapkit-ui');
const ui = root.attachShadow({mode:'open'});
const panelSheet = new CSSStyleSheet();
panelSheet.replaceSync(PANEL_CSS);
ui.adoptedStyleSheets = [panelSheet];
const pageSheet = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets,pageSheet];
document.documentElement.append(root);

ui.innerHTML = `
<button class="launcher" aria-label="Open YapKit" aria-haspopup="dialog" aria-expanded="false"><span class="notch-mark" aria-hidden="true">✦</span><span class="notch-label">YapKit</span><span class="notch-chevron" aria-hidden="true">⌃</span></button>
<dialog aria-labelledby="yk-heading">
  <header><div><h1 id="yk-heading">YapKit</h1><small>Yappin customization</small></div><form method="dialog"><button aria-label="Close YapKit">✕</button></form></header>
  <nav aria-label="Settings"><button data-tab="plugins" aria-pressed="true">Plugins</button><button data-tab="look" aria-pressed="false">Appearance</button><button data-tab="profile" aria-pressed="false">Preferences</button><button data-tab="developer" aria-pressed="false">Developer</button><button data-tab="credits" aria-pressed="false">Credits</button></nav>
  <main>
    <section id="plugins"><div class="filters"><input id="search" type="search" placeholder="Search plugins" aria-label="Search plugins"><select id="category" aria-label="Plugin category"></select><label><input id="enabled" type="checkbox"> Enabled only</label></div><div id="results"></div></section>
    <section id="look" hidden>
      <div class="fields" id="controls">
        <label>Theme<select id="theme"></select></label>
        <label>Font<select id="font"></select></label>
        <label>Motion<select id="motion"><option value="off">Off</option><option value="soft">Soft</option><option value="spring">Spring</option></select></label>
        <label>Notch label<select id="notch"><option value="label">Always visible</option><option value="icon">On hover or focus</option></select></label>
        <label>Notch corner<select id="side"><option value="right">Bottom right</option><option value="left">Bottom left</option></select></label>
      </div>
      <h2>Palette overrides</h2><div class="fields" id="colors"></div>
      <div class="actions"><button id="reset-colors">Use theme colors</button></div>
      <h2>Background image</h2>
      <form class="filters" id="background-form"><input id="url" type="url" aria-label="Background image URL" placeholder="https://example.com/image.webp"><button>Apply URL</button><button type="button" id="clear">Clear</button></form>
      <div class="actions"><label>Local image <input id="image" type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/avif"></label></div>
      <div class="preview" id="preview"><span>Background preview</span></div>
    </section>
    <section id="profile" hidden>
      <h2>Preferences backup</h2><p>Export your theme and plugin toggles as JSON.</p>
      <div class="actions"><button id="export">Export preferences</button><label>Import JSON <input id="import" type="file" accept=".json,application/json"></label></div>
      <h2>Restore defaults</h2><button id="reset">Reset YapKit preferences</button>
    </section>
    <section id="developer" hidden>
      <h2>Custom plugins</h2><p>Preview a local visual rule or save it as a toggleable plugin. Rules use built-in page targets and styling properties.</p>
      <details open><summary>JSON format and supported values</summary><p class="developer-help">Targets are message, text, composer, sidebar, and media. Colors use six-digit hex. Radius is 0–40px, letter spacing is 0–3px, font weight is 100–900 in steps of 100, and opacity is 0–1 in steps of 0.1.</p></details>
      <label for="custom-source">Plugin JSON</label>
      <textarea id="custom-source" rows="7" spellcheck="false"></textarea>
      <div class="actions"><button id="try-plugin">Preview</button><button id="save-plugin">Save plugin</button><button id="stop-preview">Clear preview</button></div>
      <div id="custom-list"></div>
    </section>
    <section id="credits" hidden>
      <h2>YapKit</h2><p>Created and maintained by <strong>cvtzy</strong>.</p>
      <h2>Inspiration</h2><p><a href="https://www.yapin.gg/" rel="noopener noreferrer" target="_blank">Yapin</a> inspired YapKit and is the platform it’s built for.</p>
      <h2>Bundled themes</h2><p>The original Yap++ themes are credited in the <a href="https://github.com/cvtzy/yapkit/blob/main/NOTICE" rel="noopener noreferrer" target="_blank">NOTICE</a>.</p>
    </section>
  </main>
  <p class="status" role="status"></p><footer><span>YapKit · cvtzy</span><a href="https://github.com/cvtzy/yapkit" rel="noopener noreferrer" target="_blank">GitHub ↗</a></footer>
</dialog>`;

const get = id => ui.getElementById(id);
const status = message => { ui.querySelector('.status').textContent = message; };
const dialog = ui.querySelector('dialog');
const launcher = ui.querySelector('.launcher');
let previewPlugin = null;
function save() {
  try { localStorage.setItem(key,JSON.stringify(prefs)); return true; }
  catch { status('Could not save preferences in this browser.'); return false; }
}
function options(id, entries, groupLabel) {
  const select = get(id);
  const container = groupLabel ? document.createElement('optgroup') : select;
  if (groupLabel) {
    container.label = groupLabel;
    select.append(container);
  }
  for (const [value,label] of entries) {
    const item = document.createElement('option');
    item.value = value;
    item.textContent = label;
    container.append(item);
  }
}
options('theme',[['','Yapin default']]);
options('theme',Object.keys(palettes).map(name=>[name,name]),'YapKit palettes');
options('theme',Object.keys(LEGACY_THEMES).map(file=>[
  file,'Yap++ · '+file.replace(/\.css$/,'').replaceAll('_',' ')
]),'Original Yap++ themes');
options('font',[['default','Yappin default'],['system','System sans'],['round','Rounded'],['mono','Monospace'],['serif','Georgia'],['verdana','Verdana']]);
const groups = ['Quick tools',...new Set(all.slice(1).map(p=>p[2]).sort())];
options('category',[['','All categories'],...groups.map(x=>[x,x])]);

function field(parent,id,label,type,bounds) {
  const wrapper = document.createElement('label');
  wrapper.textContent = label;
  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  if (bounds) [input.min,input.max] = bounds;
  wrapper.append(input);
  get(parent).append(wrapper);
}
for(const [id,label] of Object.entries({size:'Text size',line:'Line spacing',radius:'Corner radius',opacity:'Image visibility',duration:'Animation duration (ms)',offset:'Notch bottom offset (px)',spacing:'Extra message spacing (px)',saturation:'Media saturation (%)'})) field('controls',id,label,'range',range[id]);
for(const id of colors) field('colors',id,id[0].toUpperCase()+id.slice(1),'color');

const palette = () => (palettes[prefs.theme] || ['#211b24','#302832','#f098d7','#f3edf4'])
  .map((value,i) => prefs[['surface','panel','accent','text'][i]] || value);
function paint() {
  const [surface,panel,accent,text] = palette();
  const glass = prefs.theme === 'Liquid Glass';
  root.dataset.theme = glass ? 'glass' : '';
  const builtIn = Object.hasOwn(palettes,prefs.theme);
  const url = prefs.background ? `url(${JSON.stringify(prefs.background)})` : '';
  root.dataset.side = prefs.side;
  root.dataset.motion = prefs.motion;
  root.dataset.notch = prefs.notch;
  const duration = prefs.motion === 'off' ? 0 : prefs.duration;
  root.style.setProperty('--yk-duration',duration+'ms');
  root.style.setProperty('--yk-offset',prefs.offset+'px');
  root.toggleAttribute('data-wallpaper', Boolean(url));
  root.style.setProperty('--accent',accent);
  get('preview').style.backgroundColor = surface;
  get('preview').style.backgroundImage = url;
  pageSheet.replaceSync([
    Object.hasOwn(LEGACY_THEMES,prefs.theme) ? LEGACY_THEMES[prefs.theme] : '',
    `html:root{--yk-accent:${accent};--yk-duration:${duration}ms}`,
    (builtIn || prefs.surface) && `.app,.app :is(.main,.chat,.messages,.messages-inner){background-color:${surface}!important}`,
    (builtIn || prefs.panel) && `.app :is(nav.rail,aside.sidebar,aside.side-panel,.main-head,.composer-box){background-color:${panel}!important}`,
    (builtIn || prefs.text) && `.app :is(.msg-text,.msg-head,.channel-name,${composer}){color:${text}!important}`,
    (builtIn || prefs.accent) && `.app :is(.mention,.msg-text a,.sidebar-channel.active){color:${accent}!important}`,
    (prefs.font !== 'default' || prefs.size !== 15 || prefs.line !== 15) &&
      `.app :is(.msg-text,${composer}){${prefs.font !== 'default' ? 'font-family:'+fonts[prefs.font]+'!important;' : ''}font-size:${prefs.size}px!important;line-height:${prefs.line/10}!important}`,
    prefs.radius !== 8 && `.app :is(.composer-box,.msg-image,.link-preview){border-radius:${prefs.radius}px!important}`,
    url && `html:root{background-color:${surface}!important;background-image:linear-gradient(rgb(20 21 25 / ${1-prefs.opacity/100}),rgb(20 21 25 / ${1-prefs.opacity/100})),${url}!important;background-position:center!important;background-size:cover!important;background-attachment:fixed!important}html:root body,html:root .app,html:root .app :is(.main,.chat,.messages,.messages-inner,.chat-wrap){background:transparent!important}`,
    glass && `
      html:root:not(:has(yapkit-ui[data-wallpaper])) {
        background:radial-gradient(ellipse at 12% 10%,#5177bd88,transparent 54%),radial-gradient(ellipse at 90% 80%,#6951a477,transparent 55%),${surface}!important;
      }
      html:root body,html:root .app,html:root .app :is(.main,.chat,.messages,.messages-inner,.chat-wrap) {
        background:transparent!important;
      }
      html:root .app :is(nav.rail,aside.sidebar,aside.side-panel,.main-head,.composer-box) {
        background-color:rgb(from ${panel} r g b / .73)!important;
        backdrop-filter:blur(18px) saturate(1.3);
        border:1px solid #d6eaff35;
        box-shadow:inset 0 1px #ffffff24,0 8px 25px #0b102532;
      }
    `,
    prefs.spacing && `.messages .msg{margin-block:${prefs.spacing}px!important}`,
    prefs.saturation !== 100 && `.messages :is(.msg-image,.msg-linkimgs img,.msg video){filter:saturate(${prefs.saturation}%)}`,
    duration && `@media(prefers-reduced-motion:no-preference){@keyframes yk-site-enter{from{opacity:.7;transform:translateY(${prefs.motion === 'spring' ? 8 : 3}px)}}.app :is(.ctx-menu,.emoji-picker,.profile-card){animation:yk-site-enter var(--yk-duration) ease-out}.app :is(.icon-btn,.sidebar-channel,.msg){transition:background-color var(--yk-duration),box-shadow var(--yk-duration)}}`,
    ...cssPlugins.filter(([id])=>active(id)).map(p=>p[4]),
    ...[...prefs.custom,previewPlugin].filter(item=>item?.enabled).map(item =>
      `${pluginTargets[item.target]}{${item.property}:${item.value}!important}`),
    (prefs.motion === 'off' || active('motion')) && '.app,.app *,.app *::before,.app *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}'
  ].filter(Boolean).join('\n'));
  refreshChat();
  refreshCenterNotch();
}
function syncFields() {
  for (const id of ['theme','font','side','motion','notch',...Object.keys(range)]) get(id).value = prefs[id];
  get('category').value = prefs.category;
  get('enabled').checked = prefs.enabledOnly;
  showTab();
  const [surface,panel,accent,text] = palette();
  for (const [id,value] of Object.entries({surface,panel,accent,text})) get(id).value = value;
  get('url').value = prefs.background.startsWith('https:') ? prefs.background : '';
  paint();
  render();
  renderCustom();
}
function render() {
  const query = get('search').value.trim().toLowerCase();
  const container = get('results');
  container.replaceChildren();
  for (const group of groups) {
    if (get('category').value && get('category').value !== group) continue;
    const rows = all.filter(([id,title,category,description])=>category === group &&
      (!get('enabled').checked || active(id)) && (title+' '+description).toLowerCase().includes(query));
    if (!rows.length) continue;
    const section = document.createElement('details');
    section.open = true;
    const summary = document.createElement('summary');
    summary.textContent = group + ' · ' + rows.length;
    section.append(summary);
    for (const [id,title,,description] of rows) {
      const row = document.createElement('label');
      row.className = 'plugin';
      const info = document.createElement('span');
      const name = document.createElement('strong');
      const desc = document.createElement('small');
      name.textContent = title;
      desc.textContent = description;
      info.append(name,desc);
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.setAttribute('role','switch');
      check.setAttribute('aria-label',title);
      check.checked = active(id);
      check.onchange = () => {
        prefs.enabled = check.checked ? [...prefs.enabled,id] : prefs.enabled.filter(x=>x!==id);
        save();
        paint();
        if (get('enabled').checked) render();
      };
      row.append(info,check);
      section.append(row);
    }
    container.append(section);
  }
  if (!container.childElementCount) container.textContent = 'No matching plugins.';
}
get('search').addEventListener('input',render);
for (const id of ['category','enabled']) get(id).addEventListener('input',() => {
  prefs.category = get('category').value;
  prefs.enabledOnly = get('enabled').checked;
  save();
  render();
});
for (const id of ['theme','font','side','motion','notch',...Object.keys(range),...colors]) get(id).addEventListener('input',() => {
  prefs[id] = Object.hasOwn(range,id) ? Number(get(id).value) : get(id).value;
  if (id === 'theme') for (const name of colors) delete prefs[name];
  save();
  if (id === 'theme') syncFields();
  else paint();
});
get('reset-colors').onclick = () => {
  for (const id of colors) delete prefs[id];
  save();
  syncFields();
};
let imageRequest = 0;
async function applyImage(read) {
  const ticket = ++imageRequest;
  try {
    const value = await read();
    const url = imageURL(value);
    if (value && !url) throw Error('Choose a direct HTTPS image URL or a supported local image.');
    if (url) {
      status('Checking image…');
      const image = new Image();
      image.referrerPolicy = 'no-referrer';
      image.src = url;
      let timer;
      try {
        await Promise.race([image.decode(),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Image timed out.')),8000);})]);
      } finally { clearTimeout(timer); }
    }
    if (ticket !== imageRequest) return;
    prefs.background = url;
    if (save()) status(url ? 'Background saved.' : 'Background cleared.');
    syncFields();
  } catch (error) {
    if (ticket === imageRequest) status('Unable to load image. ' + error.message);
  }
}
get('background-form').onsubmit = event => {event.preventDefault();void applyImage(()=>get('url').value.trim());};
get('clear').onclick = () => void applyImage(()=>'');
get('image').onchange = event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  void applyImage(() => new Promise((resolve,reject) => {
    if (file.size > 1000000) {reject(Error('Use a file under 1 MB.'));return;}
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(Error('Could not read the file.'));
    reader.readAsDataURL(file);
  }));
};
get('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(prefs,null,2)],{type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'yapkit-preferences.json';
  ui.append(link);
  link.click();
  link.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
};
get('import').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 1500000) throw Error('The file is too large.');
    const data = JSON.parse(await file.text());
    if (!data || !Array.isArray(data.enabled)) throw Error('Choose a YapKit preferences export.');
    imageRequest++;
    prefs = normalize(data);
    if (save()) status('Preferences imported.');
    syncFields();
  } catch(error) {status(error.message);}
};
get('reset').onclick = () => {
  if (!confirm('Reset all YapKit preferences?')) return;
  imageRequest++;
  prefs = normalize();
  previewPlugin = null;
  if (save()) status('Preferences reset.');
  syncFields();
};
const tabButtons = ui.querySelectorAll('nav button');
function showTab() {
  for (const tab of tabButtons) {
    const selected = tab.dataset.tab === prefs.tab;
    tab.setAttribute('aria-pressed',selected);
    get(tab.dataset.tab).hidden = !selected;
  }
}
for (const button of tabButtons) button.onclick = () => {
  prefs.tab = button.dataset.tab;
  status('');
  save();
  showTab();
};
window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage || (event.key !== key && event.key !== null)) return;
  try {
    prefs = normalize(JSON.parse(event.newValue));
    imageRequest++;
    syncFields();
  } catch {}
});
launcher.onclick = () => {
  dialog.showModal();
  launcher.setAttribute('aria-expanded','true');
};
dialog.onclose = () => {
  launcher.setAttribute('aria-expanded','false');
  launcher.focus();
};

get('custom-source').value = JSON.stringify({name:'Glow text',target:'text',property:'color',value:'#f0b7ff'},null,2);
function renderCustom() {
  const list = get('custom-list');
  list.replaceChildren();
  prefs.custom.forEach((plugin,index) => {
    const row = document.createElement('div');
    row.className = 'plugin';
    const label = document.createElement('label');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = plugin.enabled;
    check.onchange = () => { plugin.enabled = check.checked; save(); paint(); };
    label.append(check,document.createTextNode(' '+plugin.name));
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label','Remove '+plugin.name);
    remove.onclick = () => {
      prefs.custom.splice(index,1);
      save();
      paint();
      renderCustom();
    };
    row.append(label,remove);
    list.append(row);
  });
}
function readPlugin() {
  const source = get('custom-source').value;
  if (source.length > 4000) throw Error('Plugin JSON is too long.');
  return parsePlugin(JSON.parse(source));
}
get('try-plugin').onclick = () => {
  try {
    previewPlugin = {...readPlugin(),enabled:true};
    paint();
    status('Preview active.');
  } catch(error) { status(error.message); }
};
get('stop-preview').onclick = () => {
  previewPlugin = null;
  paint();
  status('Preview cleared.');
};
get('save-plugin').onclick = () => {
  try {
    const plugin = readPlugin();
    const existing = prefs.custom.findIndex(item=>item.name === plugin.name);
    if (existing >= 0) prefs.custom[existing] = plugin;
    else {
      if (prefs.custom.length >= 40) throw Error('Remove a custom plugin before adding another.');
      prefs.custom.push(plugin);
    }
    previewPlugin = null;
    if (save()) status('Custom plugin saved.');
    paint();
    renderCustom();
  } catch(error) { status(error.message); }
};

const counter = document.createElement('output');
counter.style.cssText = 'position:fixed;right:16px;bottom:64px;z-index:2147483645;background:#211b24;color:#f7edf8;border:1px solid #654c66;padding:4px 8px;border-radius:8px;font:12px system-ui;pointer-events:none';
counter.hidden = true;
document.body.append(counter);
function refreshChat() {
  const input = document.querySelector(composer);
  const value = input?.value ?? input?.textContent ?? '';
  counter.hidden = !active('counter') || document.activeElement !== input;
  const count = value.trim() ? value.trim().split(/\s+/u).length : 0;
  const label = [...value].length + ' characters · ' + count + (count === 1 ? ' word' : ' words');
  if (counter.textContent !== label) counter.textContent = label;
}
let queued = false;
function refreshSoon() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {queued = false;refreshChat();});
}
for(const name of ['input','focusin','focusout']) document.addEventListener(name,refreshSoon);

document.addEventListener('keydown',event => {
  if (!event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.repeat || event.isComposing || event.defaultPrevented || dialog.open ||
      event.target.closest?.('input,textarea,select,[contenteditable="true"]')) return;
  const id = {KeyJ:'composer',End:'latest',Home:'oldest'}[event.code];
  if (!id || !active(id)) return;
  const input = document.querySelector(composer);
  switch (id) {
    case 'composer':
      if (!input) return;
      input.focus();
      break;
    case 'latest':
    case 'oldest': {
      const list = document.querySelector('.messages');
      if (!list) return;
      list.scrollTop = id === 'latest' ? list.scrollHeight : 0;
      const items = list.querySelectorAll('.msg');
      items[id === 'latest' ? items.length - 1 : 0]?.scrollIntoView({block:id === 'latest' ? 'end' : 'start'});
      break;
    }
  }
  event.preventDefault();
});
