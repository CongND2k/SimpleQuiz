const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  readQuizData: () => ipcRenderer.invoke('quiz:read'),
  getQuizDataPath: () => ipcRenderer.invoke('quiz:path'),
})
