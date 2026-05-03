const { app, BrowserWindow, ipcMain, session } = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const net = require("net");
const fs = require("fs");

const isDev = process.env.NODE_ENV === "development";

const BACKEND_WS_PORT = 8765;
const NEXT_HTTP_PORT = 3000;

/** 포트가 이미 사용 중이면 true (이미 백엔드/다른 인스턴스가 떠 있을 수 있음) */
function isPortInUse(port, host = "0.0.0.0") {
  return new Promise((resolve) => {
    const srv = net.createServer();
    srv.once("error", (err) => {
      if (err.code === "EADDRINUSE") resolve(true);
      else resolve(false);
    });
    srv.once("listening", () => {
      srv.close(() => resolve(false));
    });
    srv.listen(port, host);
  });
}

async function startPythonBackend() {
  if (isDev) return;
  if (await isPortInUse(BACKEND_WS_PORT)) {
    console.log(
      `[backend] Port ${BACKEND_WS_PORT} already in use; skipping core_only spawn.`
    );
    return;
  }
  const backendPath = path.join(process.resourcesPath, "backend", "core_only");
  const backend = spawn(backendPath, [], {
    cwd: path.join(process.resourcesPath, "backend"),
  });
  backend.stdout.on("data", (data) => console.log(`[backend] ${data}`));
  backend.stderr.on("data", (data) => console.error(`[backend] ${data}`));
}

/** WebSocket 포트가 accept 될 때까지 대기 (백엔드 기동 완료, Matplotlib 폰트 캐시 등으로 지연 가능) */
async function waitForBackend(port = BACKEND_WS_PORT, timeout = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      await new Promise((resolve, reject) => {
        const socket = new net.Socket();
        socket.once("connect", () => {
          socket.destroy();
          resolve();
        });
        socket.once("error", () => {
          socket.destroy();
          reject();
        });
        socket.connect(port, "127.0.0.1");
      });
      return true;
    } catch {
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  return false;
}

function getStandaloneRoot() {
  if (!app.isPackaged) {
    return path.join(__dirname, "..", ".next", "standalone");
  }
  const unpacked = path.join(
    process.resourcesPath,
    "app.asar.unpacked",
    ".next",
    "standalone"
  );
  if (fs.existsSync(path.join(unpacked, "server.js"))) return unpacked;
  return path.join(app.getAppPath(), ".next", "standalone");
}

function resolveStandaloneServerJs() {
  const standaloneRoot = getStandaloneRoot();
  const primary = path.join(standaloneRoot, "server.js");
  if (fs.existsSync(primary)) return primary;
  if (!fs.existsSync(standaloneRoot)) return primary;
  const stack = [standaloneRoot];
  while (stack.length) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isFile() && e.name === "server.js") return full;
      if (e.isDirectory() && e.name !== "node_modules") stack.push(full);
    }
  }
  return primary;
}

async function startNextServer() {
  if (isDev) return;
  if (await isPortInUse(NEXT_HTTP_PORT)) {
    console.log(
      `[next] Port ${NEXT_HTTP_PORT} already in use; skipping embedded Next server.`
    );
    return;
  }
  const serverPath = resolveStandaloneServerJs();
  process.env.PORT = String(NEXT_HTTP_PORT);
  process.env.HOSTNAME = "127.0.0.1";
  require(serverPath);
}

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

  await win.loadURL(`http://127.0.0.1:${NEXT_HTTP_PORT}`);
  win.show();
}

app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler(
    (_wc, permission, callback) => {
      if (permission === "media") callback(true);
      else callback(false);
    }
  );

  await startPythonBackend();
  if (!isDev) {
    const ok = await waitForBackend(BACKEND_WS_PORT, 30000);
    if (!ok) {
      console.error(
        `[backend] Port ${BACKEND_WS_PORT} did not open within timeout; continuing anyway.`
      );
    }
  }
  await startNextServer();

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