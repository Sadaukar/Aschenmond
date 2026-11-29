// Aschenmond – Desktop-Hülle (Electron)
const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

// Grafikkarte auch dann nutzen, wenn Chromium sie auf Linux sonst sperrt
app.commandLine.appendSwitch('ignore-gpu-blocklist');
// Viele aktuelle Distributionen (z. B. Ubuntu 24.04 / Linux Mint 22) blockieren die
// Chromium-Sandbox für AppImages. Das Spiel lädt nur lokale Dateien.
app.commandLine.appendSwitch('no-sandbox');

function createWindow() {
  const win = new BrowserWindow({
    width: 1600,
    height: 1000,
    minWidth: 960,
    minHeight: 600,
    backgroundColor: '#050507',
    title: 'Aschenmond',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.removeMenu();

  // F11: Vollbild an/aus
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') {
      win.setFullScreen(!win.isFullScreen());
      e.preventDefault();
    }
  });

  // Links (z. B. GitHub) im normalen Browser öffnen, nicht im Spielfenster
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); }
  });

  win.loadFile(path.join(__dirname, 'build', 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
