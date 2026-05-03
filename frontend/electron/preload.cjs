const { contextBridge, ipcRenderer } = require("electron");

const IPC_THRESHOLD = 5; // 픽셀 기준
const IPC_INTERVAL_MS = 16; // 60fps 기준

let latestGaze = null;
let lastSentGaze = null;
let intervalId = null;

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

contextBridge.exposeInMainWorld("desktop", {
  platform: process.platform,
  sendGazePoint: (point) => {
    // ✅ 클램핑 없이 그대로 저장
    latestGaze = point;
    startFlushInterval();
  },
  toggleFullscreen: () => ipcRenderer.invoke("toggle-fullscreen"),
  rightClick: (coords) => ipcRenderer.invoke("right-click", coords),
  leftClick: (coords) => ipcRenderer.invoke("left-click", coords),
  doubleClick: (coords) => ipcRenderer.invoke("double-click", coords),
});