const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Store operations
  store: {
    get: (key) => ipcRenderer.invoke('store-get', key),
    set: (key, value) => ipcRenderer.invoke('store-set', key, value),
    delete: (key) => ipcRenderer.invoke('store-delete', key)
  },
  
  // Tweak operations
  executeTweak: (tweakId, tweakData) => ipcRenderer.invoke('execute-tweak', tweakId, tweakData),
  
  // System info
  getSystemInfo: () => ipcRenderer.invoke('get-system-info'),
  getDiskInfo: () => ipcRenderer.invoke('get-disk-info'),
  getGpuInfo: () => ipcRenderer.invoke('get-gpu-info'),
  
  // Window controls
  window: {
    minimize: () => ipcRenderer.invoke('window-minimize'),
    maximize: () => ipcRenderer.invoke('window-maximize'),
    close: () => ipcRenderer.invoke('window-close'),
    isMaximized: () => ipcRenderer.invoke('window-is-maximized')
  },
  
  // External link handling
  openExternalLink: (url) => ipcRenderer.invoke('open-external-link', url),
  
  // Multiple tweak execution
  executeMultipleTweaks: (tweakIds) => ipcRenderer.invoke('execute-multiple-tweaks', tweakIds),
  
  // Platform info
  platform: process.platform
});
