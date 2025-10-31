const { app, BrowserWindow, Notification } = require('electron');
const path = require('path');

// Håll en global referens till window-objektet för att undvika garbage collection
let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 600,
    icon: path.join(__dirname, 'assets', 'icons', '512x512.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      webSecurity: true,
    },
    titleBarStyle: 'hiddenInset', // Mac-style titlebar
    backgroundColor: '#ffffff',
  });

  // Ladda din webbapp
  const isDev = process.env.NODE_ENV === 'development';
  const appUrl = isDev
    ? 'http://localhost:3000'
    : 'https://www.agoodsport.se';

  mainWindow.loadURL(appUrl);

  // Öppna DevTools i development mode
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Hantera window close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Hantera externa länkar (öppna i default browser istället för i appen)
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });

  // Hantera notifications från webappen
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.executeJavaScript(`
      // Override Notification API för att använda Electron's notifications
      if (window.Notification) {
        const OriginalNotification = window.Notification;
        window.Notification = class extends OriginalNotification {
          constructor(title, options) {
            super(title, options);
            // Skicka även via Electron för bättre Mac-integration
            if (OriginalNotification.permission === 'granted') {
              require('electron').ipcRenderer.send('show-notification', {
                title,
                body: options?.body || '',
                icon: options?.icon
              });
            }
          }
        };
      }
    `);
  });
}

// Skapa fönstret när Electron är redo
app.whenReady().then(() => {
  createWindow();

  // På macOS är det vanligt att återskapa fönstret när dock-ikonen klickas
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Avsluta när alla fönster är stängda (utom på macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Hantera notifications från renderer process
const { ipcMain } = require('electron');
ipcMain.on('show-notification', (event, { title, body, icon }) => {
  if (Notification.isSupported()) {
    new Notification({
      title,
      body,
      icon,
    }).show();
  }
});
