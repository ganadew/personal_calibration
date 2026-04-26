const { contextBridge } = require("electron")

contextBridge.exposeInMainWorld("focus2Electron", {
  platform: process.platform,
})
