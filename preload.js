// Preload script - currently empty, kept for future Electron IPC bridges
// (matches the architecture described in README_EXE.md)

const { contextBridge } = require('electron');

// Expose a minimal safe API if needed later
contextBridge.exposeInMainWorld('htstudioDesktop', {
  platform: process.platform,
  isElectron: true
});
