const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('matchArchive', {
  save: (text) => ipcRenderer.invoke('archive:save', text),
  list: () => ipcRenderer.invoke('archive:list'),
  read: (id) => ipcRenderer.invoke('archive:read', id),
});
