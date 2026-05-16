const { contextBridge, ipcRenderer } = require("electron");

const isOverlay = process.argv.includes("--overlay-window");

const IPC_THRESHOLD = 5;
const IPC_INTERVAL_MS = 16;

let latestGaze = null;
let lastSentGaze = null;
let intervalId = null;

let gazeMapping = {
  screenWidth: 1920,
  screenHeight: 1080,
  displayX: 0,
  displayY: 0,
  offsetX: 0,
  offsetY: 0,
};

async function refreshGazeMapping() {
  try {
    const next = await ipcRenderer.invoke("gaze:getMapping");
    if (next && typeof next.screenWidth === "number") {
      gazeMapping = next;
    }
  } catch {
    /* ignore */
  }
}

ipcRenderer.on("gaze:mapping", (_event, mapping) => {
  if (mapping && typeof mapping.screenWidth === "number") {
    gazeMapping = mapping;
  }
});

void refreshGazeMapping();

function hasMeaningfulDelta(prev, next) {
  if (!prev) return true;
  const dx = Math.abs(next.x - prev.x);
  const dy = Math.abs(next.y - prev.y);
  return dx > IPC_THRESHOLD || dy > IPC_THRESHOLD;
}

function startFlushInterval() {
  if (intervalId) return;
  intervalId = setInterval(() => {
    if (!latestGaze) return;
    if (!hasMeaningfulDelta(lastSentGaze, latestGaze)) return;
    lastSentGaze = latestGaze;
    ipcRenderer.invoke("gaze:update", latestGaze);
    latestGaze = null;
  }, IPC_INTERVAL_MS);
}

function normGazeToClient(g) {
  return {
    x: g.x * gazeMapping.screenWidth - gazeMapping.offsetX,
    y: g.y * gazeMapping.screenHeight - gazeMapping.offsetY,
  };
}

function normGazeToScreen(g) {
  const displayX = gazeMapping.displayX ?? 0;
  const displayY = gazeMapping.displayY ?? 0;
  return {
    x: Math.round(displayX + g.x * gazeMapping.screenWidth),
    y: Math.round(displayY + g.y * gazeMapping.screenHeight),
  };
}

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
  isOverlay,
  refreshGazeMapping,
  getGazeMapping: () => ({ ...gazeMapping }),
  normGazeToClient,
  normGazeToScreen,
  sendGazePoint: (point) => {
    latestGaze = point;
    startFlushInterval();
  },
  setOverlayPassthrough: (enabled) =>
    ipcRenderer.invoke("overlay:setPassthrough", enabled),
  toggleFullscreen: () => ipcRenderer.invoke("toggle-fullscreen"),
  globalNavBack: () => ipcRenderer.invoke("global:nav-back"),
  globalRefresh: () => ipcRenderer.invoke("global:refresh"),
  globalToggleFullscreen: () => ipcRenderer.invoke("global:toggle-fullscreen"),
  globalScroll: (deltaY) => ipcRenderer.invoke("global:scroll", { deltaY }),
  globalZoomIn: () => ipcRenderer.invoke("global:zoom-in"),
  globalZoomOut: () => ipcRenderer.invoke("global:zoom-out"),
  globalTypeText: (text) => ipcRenderer.invoke("global:type-text", { text }),
  globalBackspace: (count) => ipcRenderer.invoke("global:backspace", { count }),
  globalLeftClick: (coords) => ipcRenderer.invoke("global:left-click", coords),
  globalRightClick: (coords) => ipcRenderer.invoke("global:right-click", coords),
  globalDoubleClick: (coords) =>
    ipcRenderer.invoke("global:double-click", coords),
  rightClick: (coords) => ipcRenderer.invoke("right-click", coords),
  leftClick: (coords) => ipcRenderer.invoke("left-click", coords),
  doubleClick: (coords) => ipcRenderer.invoke("double-click", coords),
});
