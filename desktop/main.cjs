const {app, BrowserWindow, shell, session} = require('electron');
const path = require('node:path');

const home = 'https://www.yapin.gg/';
function isYappin(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
      ['yapin.gg', 'www.yapin.gg'].includes(url.hostname);
  } catch { return false; }
}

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
