const notch = document.createElement('div');
notch.className = 'center-notch';
notch.hidden = true;
notch.innerHTML = `
<button type="button" class="center-trigger" aria-expanded="false" aria-controls="center-tools"><span aria-hidden="true">✦</span><span>YapKit</span><time></time></button>
<section id="center-tools" hidden aria-label="YapKit quick tools">
  <nav aria-label="Quick tools">
    <button type="button" data-tool="assistant" aria-pressed="true">AI</button>
    <button type="button" data-tool="weather" aria-pressed="false">Weather</button>
    <button type="button" data-tool="calendar" aria-pressed="false">Calendar</button>
    <button type="button" data-tool="call" aria-pressed="false">Call</button>
  </nav>
  <div data-view="assistant">
    <h2>yapkit:latest</h2>
    <p id="yk-ai-hint"></p>
    <form id="yk-ask">
      <label>Ask YapKit<textarea name="prompt" rows="2" maxlength="4000" required placeholder="Ask a question or say “enable Retro grid”"></textarea></label>
      <label id="yk-image-label">Attach an image <input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label>
      <button type="submit">Send</button>
    </form>
    <p id="yk-answer" role="status"></p>
  </div>
  <div data-view="weather" hidden>
    <h2>Weather</h2>
    <form id="yk-weather"><label>City or ZIP code<input name="city" maxlength="80" placeholder="Enter a location" required></label><button>Open forecast ↗</button></form>
    <p>Opens a forecast in your browser. YapKit keeps your location on this device until you open the forecast.</p>
  </div>
  <div data-view="calendar" hidden>
    <h2>Calendar</h2>
    <form id="yk-calendar"><label>Date<input name="day" type="date" required></label><label>Reminder<input name="note" maxlength="140" placeholder="Add a note for this date"></label><button>Save note</button></form>
    <p>Notes are saved on this device.</p>
  </div>
  <div data-view="call" hidden>
    <h2>Call</h2><p id="yk-call-state" role="status"></p>
    <button type="button" id="yk-call-focus">Focus Yapin’s call controls</button>
    <p>Use Yapin’s controls to mute, leave, and see who’s in the call.</p>
  </div>
</section>`;
ui.prepend(notch);
const trigger = notch.querySelector('.center-trigger');
const toolsPanel = get('center-tools');
const toolsNav = notch.querySelectorAll('[data-tool]');
const views = notch.querySelectorAll('[data-view]');
const ask = get('yk-ask');
const calendar = get('yk-calendar');
const weather = get('yk-weather');
const replyText = get('yk-answer');

function dateKey(date) {
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
function updateClock() {
  const now = new Date();
  const clock = notch.querySelector('time');
  clock.dateTime = now.toISOString();
  clock.textContent = now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});
}
let clockTimer;
function refreshCenterNotch() {
  const on = active('center-notch');
  if (notch.hidden === !on) return;
  notch.hidden = !on;
  if (on) {
    updateClock();
    clockTimer = setInterval(updateClock,10000);
  } else {
    clearInterval(clockTimer);
    setNotchOpen(false);
  }
}
function setNotchOpen(open) {
  toolsPanel.hidden = !open;
  trigger.setAttribute('aria-expanded',String(open));
  if (open) {
    weather.elements.city.value = prefs.weatherCity;
    calendar.elements.note.value = prefs.calendarNotes[calendar.elements.day.value] || '';
    refreshCall();
  }
}
trigger.onclick = () => setNotchOpen(toolsPanel.hidden);
notch.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !toolsPanel.hidden) {
    setNotchOpen(false);
    trigger.focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (!event.composedPath().includes(notch)) setNotchOpen(false);
});
for (const button of toolsNav) button.onclick = () => {
  for (const item of toolsNav) item.setAttribute('aria-pressed',String(item === button));
  for (const view of views) view.hidden = view.dataset.view !== button.dataset.tool;
  if (button.dataset.tool === 'call') refreshCall();
};

calendar.elements.day.value = dateKey(new Date());
calendar.elements.day.max = '9999-12-31';
calendar.elements.day.onchange = () => {
  calendar.elements.note.value = prefs.calendarNotes[calendar.elements.day.value] || '';
};
calendar.onsubmit = event => {
  event.preventDefault();
  const day = calendar.elements.day.value;
  const note = calendar.elements.note.value.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return;
  if (note) {
    if (!Object.hasOwn(prefs.calendarNotes,day) && Object.keys(prefs.calendarNotes).length >= 366) {
      calendar.elements.note.setCustomValidity('Clear an existing calendar note before adding another.');
      calendar.elements.note.reportValidity();
      calendar.elements.note.setCustomValidity('');
      return;
    }
    prefs.calendarNotes[day] = note;
  } else delete prefs.calendarNotes[day];
  const button = calendar.querySelector('button');
  button.textContent = save() ? 'Saved' : 'Could not save';
  setTimeout(() => { button.textContent = 'Save note'; },1500);
};
weather.onsubmit = event => {
  event.preventDefault();
  const city = weather.elements.city.value.trim();
  if (!city) return;
  prefs.weatherCity = city;
  save();
  window.open('https://www.google.com/search?q='+encodeURIComponent('weather '+city),'_blank','noopener,noreferrer');
};

const findCallControl = () => [...document.querySelectorAll('button[aria-label],button[title]')].find(button =>
  button.getClientRects().length && /^(leave call|hang up|disconnect|leave voice)$/i.test((button.getAttribute('aria-label') || button.title).trim()));
function refreshCall() {
  const found = Boolean(findCallControl());
  get('yk-call-state').textContent = found ? 'Yapin’s call controls are visible.' : 'No call controls found on this page.';
  get('yk-call-focus').disabled = !found;
}
get('yk-call-focus').onclick = () => {
  const control = findCallControl();
  if (control) {
    setNotchOpen(false);
    control.focus();
  } else refreshCall();
};

const hasGroq = typeof desktopAsk === 'function';
get('yk-image-label').hidden = !hasGroq;
get('yk-ai-hint').textContent = hasGroq
  ? 'Plugin commands run locally. Other prompts and selected images are sent to Groq.'
  : 'Plugin commands run locally. General questions and image analysis are available in the desktop app with a Groq key.';
function localPluginCommand(prompt) {
  const command = prompt.match(/^(enable|disable)\s+(.+?)[.!]?$/i);
  if (!command) return null;
  const match = all.find(([id,title]) => [id,title.toLowerCase()].includes(command[2].trim().toLowerCase()));
  if (!match) return 'I couldn’t find that plugin. Try its exact name from the Plugins panel.';
  const [id,title] = match;
  const on = command[1].toLowerCase() === 'enable';
  if (on && !active(id)) prefs.enabled.push(id);
  if (!on) prefs.enabled = prefs.enabled.filter(value=>value !== id);
  const saved = save();
  syncFields();
  return title + (on ? ' is enabled.' : ' is disabled.') + (saved ? '' : ' The change could not be saved.');
}
ask.onsubmit = async event => {
  event.preventDefault();
  const prompt = ask.elements.prompt.value.trim();
  const image = ask.elements.image.files[0];
  if (!prompt) return;
  const local = image ? null : localPluginCommand(prompt);
  if (local) { replyText.textContent = local; return; }
  if (!hasGroq) { replyText.textContent = 'Try “enable Retro grid” or “disable Retro grid”.'; return; }
  const button = ask.querySelector('button');
  button.disabled = true;
  replyText.textContent = 'Thinking…';
  try {
    let data = '';
    if (image) {
      if (image.size > 1000000 || !['image/png','image/jpeg','image/webp'].includes(image.type)) {
        throw Error('Choose a PNG, JPEG, or WebP under 1 MB.');
      }
      data = 'data:'+image.type+';base64,'+btoa(Array.from(new Uint8Array(await image.arrayBuffer()),byte=>String.fromCharCode(byte)).join(''));
    }
    const result = await desktopAsk({prompt,image:data});
    replyText.textContent = result.text || result.error;
  } catch(error) {
    replyText.textContent = error.message;
  } finally {
    button.disabled = false;
  }
};
