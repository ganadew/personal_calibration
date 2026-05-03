const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

async function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.cjs"),
    },
  });

  await win.loadURL("http://localhost:3000");
  win.show();
}

app.whenReady().then(async () => {
  // ✅ 클램핑 없이 좌표 그대로 통과
  ipcMain.handle("gaze:update", async (_event, payload) => {
    const x = Number(payload?.x);
    const y = Number(payload?.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return { ok: false };
    }
    return { ok: true, x, y };
  });

  await createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});