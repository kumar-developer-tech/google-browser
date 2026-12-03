const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    webPreferences: {
      webviewTag: true
    }
  });

  win.loadFile("index.html");
}

app.whenReady().then(createWindow);
