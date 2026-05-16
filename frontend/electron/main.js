const {
  app,
  BrowserWindow,
  ipcMain,
  session,
  screen,
} = require("electron");
const { spawn } = require("child_process");
const path = require("path");
const net = require("net");
const fs = require("fs");
const { moveAndClick, globalScroll } = require("./global-mouse");
const {
  sendFrontAppShortcut,
  typeFrontAppText,
  sendBackspace,
} = require("./global-shortcuts");

const isDev = process.env.NODE_ENV === "development";

const BACKEND_WS_PORT = 8765;
const NEXT_HTTP_PORT = 3000;

let mainWindow = null;
let overlayWindow = null;
let backendProcess = null; // 백엔드 프로세스 참조 저장
/** overlay:setPassthrough IPC가 마지막으로 요청한 값 */
let overlayPassthroughEnabled = true;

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
  backendProcess = spawn(backendPath, [], {
    cwd: path.join(process.resourcesPath, "backend"),
  });
  backendProcess.stdout.on("data", (data) => console.log(`[backend] ${data}`));
  backendProcess.stderr.on("data", (data) => console.error(`[backend] ${data}`));
}

/** WebSocket 포트가 accept 될 때까지 대기 */
async function waitForBackend(port = BACKEND_WS_PORT, timeout = 120000) {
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

function getPrimaryDisplay() {
  return screen.getPrimaryDisplay();
}

/** 정규화 시선(0~1) → 화면 절대 픽셀 (주 디스플레이 기준) */
function normGazeToScreenPoint(normX, normY) {
  const { bounds } = getPrimaryDisplay();
  return {
    x: Math.round(bounds.x + normX * bounds.width),
    y: Math.round(bounds.y + normY * bounds.height),
  };
}

/** 정규화 시선 → 해당 좌표가 속한 디스플레이의 절대 픽셀 */
function normGazeToScreenPointOnDisplay(normX, normY) {
  const primary = getPrimaryDisplay();
  const probe = {
    x: primary.bounds.x + normX * primary.bounds.width,
    y: primary.bounds.y + normY * primary.bounds.height,
  };
  const display = screen.getDisplayNearestPoint(probe);
  const { bounds } = display;
  return {
    x: Math.round(bounds.x + normX * bounds.width),
    y: Math.round(bounds.y + normY * bounds.height),
  };
}

/** 렌더러에서 elementFromPoint 용 클라이언트 좌표 매핑 */
function getGazeMappingForWindow(win) {
  if (!win || win.isDestroyed()) {
    const { bounds } = getPrimaryDisplay();
    return {
      screenWidth: bounds.width,
      screenHeight: bounds.height,
      displayX: bounds.x,
      displayY: bounds.y,
      offsetX: 0,
      offsetY: 0,
    };
  }
  const display = screen.getDisplayMatching(win.getBounds());
  const content = win.getContentBounds();
  return {
    screenWidth: display.bounds.width,
    screenHeight: display.bounds.height,
    displayX: display.bounds.x,
    displayY: display.bounds.y,
    offsetX: content.x - display.bounds.x,
    offsetY: content.y - display.bounds.y,
  };
}

function broadcastGazeMapping(win) {
  if (!win || win.isDestroyed()) return;
  win.webContents.send("gaze:mapping", getGazeMappingForWindow(win));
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

async function createMainWindow() {
  mainWindow = new BrowserWindow({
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

  const pushMapping = () => broadcastGazeMapping(mainWindow);
  mainWindow.on("move", pushMapping);
  mainWindow.on("resize", pushMapping);
  mainWindow.on("closed", () => {
    mainWindow = null;
    if (overlayWindow && !overlayWindow.isDestroyed()) {
      overlayWindow.close();
    }
  });
  mainWindow.webContents.on("did-finish-load", pushMapping);

  await mainWindow.loadURL(`http://127.0.0.1:${NEXT_HTTP_PORT}`);
  mainWindow.show();
  pushMapping();
}

async function createOverlayWindow() {
  const { bounds } = getPrimaryDisplay();

  overlayWindow = new BrowserWindow({
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    hasShadow: false,
    focusable: false,
    resizable: false,
    movable: false,
    fullscreenable: false,
    show: false,
    ...(process.platform === "darwin" ? { type: "panel" } : {}),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.cjs"),
      additionalArguments: ["--overlay-window"],
    },
  });

  overlayWindow.setIgnoreMouseEvents(true, { forward: true });
  overlayWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  if (process.platform === "darwin") {
    overlayWindow.setAlwaysOnTop(true, "screen-saver", 1);
  }

  const pushMapping = () => broadcastGazeMapping(overlayWindow);
  overlayWindow.webContents.on("did-finish-load", pushMapping);

  await overlayWindow.loadURL(
    `http://127.0.0.1:${NEXT_HTTP_PORT}/overlay`
  );
  overlayWindow.on("closed", () => {
    overlayWindow = null;
  });
  overlayWindow.show();
  pushMapping();
}

function setOverlayPassthrough(enabled) {
  overlayPassthroughEnabled = Boolean(enabled);
  if (!overlayWindow || overlayWindow.isDestroyed()) return;
  if (overlayPassthroughEnabled) {
    overlayWindow.setIgnoreMouseEvents(true, { forward: true });
  } else {
    overlayWindow.setIgnoreMouseEvents(false);
  }
}

/** 전역 합성 클릭이 오버레이(panel)에 가로막히지 않도록 잠시 숨긴 뒤 클릭 */
async function performGlobalClickAt(screenX, screenY, buttonName = "left", double = false) {
  const hadOverlay = overlayWindow && !overlayWindow.isDestroyed();
  const restorePassthrough = overlayPassthroughEnabled;

  if (hadOverlay) {
    overlayWindow.setIgnoreMouseEvents(true, { forward: true });
    overlayWindow.setAlwaysOnTop(false);
    overlayWindow.hide();
    await new Promise((r) => setTimeout(r, 100));
  }

  try {
    const result = await moveAndClick(screenX, screenY, buttonName, double);
    if (!result?.ok) {
      console.warn("[global-click] failed:", result);
    }
    return result;
  } finally {
    if (hadOverlay) {
      overlayWindow.show();
      if (process.platform === "darwin") {
        overlayWindow.setAlwaysOnTop(true, "screen-saver", 1);
      } else {
        overlayWindow.setAlwaysOnTop(true);
      }
      setOverlayPassthrough(restorePassthrough);
    }
  }
}

async function performGlobalClickNorm(normX, normY, buttonName, double) {
  const pt = normGazeToScreenPointOnDisplay(normX, normY);
  return performGlobalClickAt(pt.x, pt.y, buttonName, double);
}

// 앱 종료 시 백엔드 프로세스 정리
app.on("before-quit", () => {
  if (backendProcess) {
    backendProcess.kill();
    backendProcess = null;
  }
});

app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler(
    (_wc, permission, callback) => {
      if (permission === "media") callback(true);
      else callback(false);
    }
  );

  await startPythonBackend();
  if (!isDev) {
    const ok = await waitForBackend(BACKEND_WS_PORT, 120000);
    if (!ok) {
      console.error(
        `[backend] Port ${BACKEND_WS_PORT} did not open within timeout; continuing anyway.`
      );
    }
  }
  await startNextServer();

  ipcMain.handle("gaze:getMapping", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    return getGazeMappingForWindow(win);
  });

  ipcMain.handle("gaze:update", async (_event, payload) => {
    const x = Number(payload?.x);
    const y = Number(payload?.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return { ok: false };
    }
    return { ok: true, x, y };
  });

  ipcMain.handle("overlay:setPassthrough", (_event, enabled) => {
    setOverlayPassthrough(Boolean(enabled));
    return { ok: true };
  });

  ipcMain.handle("global:left-click", async (_event, coords) => {
    const nx = Number(coords?.x);
    const ny = Number(coords?.y);
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return { ok: false };
    return performGlobalClickNorm(nx, ny, "left", false);
  });

  ipcMain.handle("global:right-click", async (_event, coords) => {
    const nx = Number(coords?.x);
    const ny = Number(coords?.y);
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return { ok: false };
    return performGlobalClickNorm(nx, ny, "right", false);
  });

  ipcMain.handle("global:double-click", async (_event, coords) => {
    const nx = Number(coords?.x);
    const ny = Number(coords?.y);
    if (!Number.isFinite(nx) || !Number.isFinite(ny)) return { ok: false };
    return performGlobalClickNorm(nx, ny, "left", true);
  });

  ipcMain.handle("global:nav-back", async () => sendFrontAppShortcut("back"));

  ipcMain.handle("global:refresh", async () => sendFrontAppShortcut("refresh"));

  /** 전면 앱 전체화면 (macOS ⌃⌘F) — Safari·Chrome·Finder 등 */
  ipcMain.handle("global:toggle-fullscreen", async () =>
    sendFrontAppShortcut("fullscreen"),
  );

  ipcMain.handle("global:scroll", async (_event, payload) =>
    globalScroll(Number(payload?.deltaY ?? payload?.delta ?? 0)),
  );

  ipcMain.handle("global:zoom-in", async () => sendFrontAppShortcut("zoomIn"));

  ipcMain.handle("global:zoom-out", async () => sendFrontAppShortcut("zoomOut"));

  ipcMain.handle("global:type-text", async (_event, payload) =>
    typeFrontAppText(payload?.text ?? ""),
  );

  ipcMain.handle("global:backspace", async (_event, payload) =>
    sendBackspace(Number(payload?.count ?? 1)),
  );

  ipcMain.handle("toggle-fullscreen", (event) => {
    const win = BrowserWindow.fromWebContents(event.sender);
    if (!win || win === overlayWindow) return { ok: false };
    const next = !win.isFullScreen();
    win.setFullScreen(next);
    return { ok: true, fullscreen: next };
  });

  ipcMain.handle("left-click", (event, coords) => {
    const wc = event.sender;
    const win = BrowserWindow.fromWebContents(wc);
    if (win === overlayWindow) {
      const nx = Number(coords?.normX ?? coords?.x);
      const ny = Number(coords?.normY ?? coords?.y);
      if (nx <= 1 && ny <= 1 && nx >= 0 && ny >= 0) {
        return performGlobalClickNorm(nx, ny, "left", false);
      }
    }
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "left", 1);
    return { ok: true };
  });

  ipcMain.handle("right-click", (event, coords) => {
    const wc = event.sender;
    const win = BrowserWindow.fromWebContents(wc);
    if (win === overlayWindow) {
      const nx = Number(coords?.normX ?? coords?.x);
      const ny = Number(coords?.normY ?? coords?.y);
      if (nx <= 1 && ny <= 1 && nx >= 0 && ny >= 0) {
        return performGlobalClickNorm(nx, ny, "right", false);
      }
    }
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "right", 1);
    return { ok: true };
  });

  ipcMain.handle("double-click", (event, coords) => {
    const wc = event.sender;
    const win = BrowserWindow.fromWebContents(wc);
    if (win === overlayWindow) {
      const nx = Number(coords?.normX ?? coords?.x);
      const ny = Number(coords?.normY ?? coords?.y);
      if (nx <= 1 && ny <= 1 && nx >= 0 && ny >= 0) {
        return performGlobalClickNorm(nx, ny, "left", true);
      }
    }
    const x = coords?.x;
    const y = coords?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return { ok: false };
    sendMouseClick(wc, x, y, "left", 1);
    sendMouseClick(wc, x, y, "left", 2);
    return { ok: true };
  });

  screen.on("display-metrics-changed", () => {
    if (overlayWindow && !overlayWindow.isDestroyed()) {
      const { bounds } = getPrimaryDisplay();
      overlayWindow.setBounds(bounds);
      broadcastGazeMapping(overlayWindow);
    }
    broadcastGazeMapping(mainWindow);
  });

  await createMainWindow();
  await createOverlayWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});

app.on("activate", async () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    await createMainWindow();
    await createOverlayWindow();
  }
});