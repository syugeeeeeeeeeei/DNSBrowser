import { app, autoUpdater, BrowserWindow } from 'electron'

export function initializeUpdater(mainWindow: BrowserWindow): void {
  autoUpdater.on('update-downloaded', (_event, _notes, releaseName) => {
    mainWindow.webContents.send('update-downloaded', releaseName || app.getVersion())
  })

  autoUpdater.on('error', (error) => {
    mainWindow.webContents.send('update-error', error.message)
  })

  autoUpdater.setFeedURL({
    url: `https://update.electronjs.org/syugeeeeeeeeeei/DNSBrowser/${process.platform}-${process.arch}/${app.getVersion()}`
  })
  autoUpdater.checkForUpdates()
  const updateCheckInterval = setInterval(() => autoUpdater.checkForUpdates(), 60 * 60 * 1000)
  app.once('will-quit', () => clearInterval(updateCheckInterval))
}

export function downloadUpdate(): void {}

export function quitAndInstall(): void {
  autoUpdater.quitAndInstall()
}
