const {app, BrowserWindow, shell, session, ipcMain} = require('electron');
const path = require('node:path');

const home = 'https://www.yapin.gg/';
function isYappin(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
      ['yapin.gg', 'www.yapin.gg'].includes(url.hostname);
  } catch { return false; }
}

const pendingAssistant = new Set();
ipcMain.handle('yapkit:ask', async (event, request) => {
  const frame = event.senderFrame;
  if (!frame || frame.parent || !isYappin(frame.url)) return {error:'Open Yapin in the main window.'};
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return {error:'Set GROQ_API_KEY in the desktop app’s environment and restart.'};
  const {prompt,image,history} = request || {};
  const context = Array.isArray(history) ? history.slice(-10).filter(message =>
    ['user','assistant'].includes(message?.role) && typeof message.text === 'string')
    .map(({role,text}) => ({role,content:text.slice(0,4000)})) : [];
  if (typeof prompt !== 'string' || !prompt.trim() || prompt.length > 4000 ||
      typeof image !== 'string' || image.length > 1340000 ||
      (image && !/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/]+={0,2}$/i.test(image))) {
    return {error:'Invalid prompt or image.'};
  }
  const sender = event.sender.id;
  if (pendingAssistant.has(sender)) return {error:'Wait for the current request to finish.'};
  pendingAssistant.add(sender);
  try {
    const content = image ? [{type:'text',text:prompt},{type:'image_url',image_url:{url:image}}] : prompt;
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions',{
      method:'POST',
      redirect:'error',
      signal:AbortSignal.timeout(25000),
      headers:{Authorization:'Bearer '+apiKey,'Content-Type':'application/json'},
      body:JSON.stringify({
        model:'qwen/qwen3.8-27b',
        messages:[
          {role:'system',content:'You are yapkit:latest. Be a kind, brief and productive helper. Help with everyday questions, tasks, and images the user shares. You cannot access Yapin messages, accounts, or calls. YapKit handles explicit plugin commands locally.'},
          ...context,
          {role:'user',content}
        ],
        max_completion_tokens:768
      })
    });
    if (!response.ok) return {error:'Groq returned HTTP '+response.status+'. Check your key, model access, or usage limits.'};
    const result = await response.json();
    return {text:result.choices?.[0]?.message?.content || '',error:'Groq returned no answer.'};
  } catch {
    return {error:'Could not reach Groq. Try again in a moment.'};
  } finally {
    pendingAssistant.delete(sender);
  }
});

function external(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') void shell.openExternal(url.href).catch(console.error);
  } catch {}
}

function openWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 800, minWidth: 420, minHeight: 480, backgroundColor: '#1e1c22',
    webPreferences: {
      sandbox: true, contextIsolation: true, nodeIntegration: false,
      preload: path.join(__dirname, '../release/preload.cjs')
    }
  });
  function restrict(event, url) {
    if (isYappin(url)) return;
    event.preventDefault();
    external(url);
  }
  win.webContents.on('will-navigate', restrict);
  win.webContents.on('will-redirect', (event, url, isInPlace, isMainFrame) => {
    if (isMainFrame) restrict(event, url);
  });
  win.webContents.setWindowOpenHandler(({url}) => {
    if (isYappin(url)) void win.loadURL(url);
    else external(url);
    return {action:'deny'};
  });
  void win.loadURL(home).catch(console.error);
}

app.whenReady().then(() => {
  session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  session.defaultSession.setPermissionCheckHandler(() => false);
  openWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) openWindow();
  });
});
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
