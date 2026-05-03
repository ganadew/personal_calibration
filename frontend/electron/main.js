const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function sendMouseClick(contents, x, y, button, clickCount) {
  const cx = Math.max(0, Math.round(Number(x)));
  const cy = Math.max(0, Math.round(Number(y)));
  contents.sendInputEvent({ type: "mouseMove", x: cx, y: cy });
  contents.sendInputEvent({
    type: "mouseDown",
    x: cx,
    y: cy,
    button,
    clickCount,
  });
  contents.sendInputEvent({
    type: "mouseUp",
    x: cx,
    y: cy,
    button,
    clickCount,
  });
}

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

  ipcMain.handle("toggle-fullscreen", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win) return { ok: false };
    const next = !win.isFullScreen();
    win.setFullScreen(next);
    return { ok: true, fullscreen: next };
  });

  ipcMain.handle("left-click", (event, coords) => {
    const wc = event.sender;
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "left", 1);
    return { ok: true };
  });

  ipcMain.handle("right-click", (event, coords) => {
    const wc = event.sender;
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "right", 1);
    return { ok: true };
  });

  ipcMain.handle("double-click", (event, coords) => {
    const wc = event.sender;
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "left", 1);
    sendMouseClick(wc, x, y, "left", 2);
    return { ok: true };
  });

  await createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});