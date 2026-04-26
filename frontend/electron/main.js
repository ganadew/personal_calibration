const { app, BrowserWindow } = require("electron")
const path = require("path")
const { spawn } = require("child_process")

const isDev = !app.isPackaged
const devUrl = process.env.ELECTRON_START_URL || "http://localhost:3000"
const backendDefaultCwd = path.resolve(__dirname, "../../backend")
const backendDefaultCmd = "uvicorn main:app --host 127.0.0.1 --port 8000"
const shouldRunBackend = process.env.ELECTRON_DISABLE_BACKEND !== "1"

let backendProcess = null

function stopBackendProcess() {
  if (!backendProcess || backendProcess.killed) return

  if (process.platform === "win32") {
    spawn("taskkill", ["/pid", String(backendProcess.pid), "/f", "/t"], {
      windowsHide: true,
    })
  } else {
    backendProcess.kill("SIGTERM")
    setTimeout(() => {
      if (backendProcess && !backendProcess.killed) {
        backendProcess.kill("SIGKILL")
      }
    }, 2000)
  }
}

function startBackendProcess() {
  if (!shouldRunBackend) return
  if (backendProcess) return

  const backendCmd = process.env.ELECTRON_BACKEND_CMD || backendDefaultCmd
  const backendCwd = process.env.ELECTRON_BACKEND_CWD || backendDefaultCwd

  backendProcess = spawn(backendCmd, {
    cwd: backendCwd,
    shell: true,
    env: process.env,
    stdio: ["ignore", "pipe", "pipe"],
  })

  backendProcess.stdout?.on("data", (data) => {
    process.stdout.write(`[backend] ${data}`)
  })
  backendProcess.stderr?.on("data", (data) => {
    process.stderr.write(`[backend] ${data}`)
  })
  backendProcess.on("exit", (code, signal) => {
    if (code !== 0) {
      console.error(`[backend] exited with code=${code}, signal=${signal ?? "none"}`)
    }
    backendProcess = null
  })
  backendProcess.on("error", (err) => {
    console.error(`[backend] failed to start: ${err.message}`)
    backendProcess = null
  })
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1100,
    minHeight: 700,
    backgroundColor: "#000000",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (isDev) {
    win.loadURL(devUrl)
    win.webContents.openDevTools({ mode: "detach" })
    return
  }

  // 배포 빌드에서는 Next 서버를 외부에서 띄운 URL을 우선 사용
  const productionUrl = process.env.ELECTRON_START_URL
  if (!productionUrl) {
    throw new Error("ELECTRON_START_URL is required in packaged mode.")
  }
  win.loadURL(productionUrl)
}

app.whenReady().then(() => {
  startBackendProcess()
  createWindow()

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on("window-all-closed", () => {
  stopBackendProcess()
  if (process.platform !== "darwin") app.quit()
})

app.on("before-quit", () => {
  stopBackendProcess()
})
