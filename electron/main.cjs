const { app, BrowserWindow, ipcMain } = require('electron')
const fs = require('fs')
const path = require('path')

const devServerUrl = process.env.ELECTRON_DEV_URL
let quizDataPath = null

const getPreferredQuizPath = () => {
  if (app.isPackaged) {
    return path.join(path.dirname(process.execPath), 'quiz-data.json')
  }
  return path.join(app.getAppPath(), 'electron', 'quiz-data.json')
}

const getFallbackQuizPath = () => path.join(app.getPath('userData'), 'quiz-data.json')

const ensureQuizDataFile = () => {
  const defaultDataPath = path.join(__dirname, 'quiz-data.json')
  const preferredPath = getPreferredQuizPath()
  const fallbackPath = getFallbackQuizPath()

  const ensureAtPath = (targetPath) => {
    const targetDir = path.dirname(targetPath)
    try {
      fs.mkdirSync(targetDir, { recursive: true })
      if (!fs.existsSync(targetPath)) {
        fs.copyFileSync(defaultDataPath, targetPath)
      }
      fs.accessSync(targetDir, fs.constants.W_OK)
      return targetPath
    } catch {
      return null
    }
  }

  return ensureAtPath(preferredPath) ?? ensureAtPath(fallbackPath)
}

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl)
  } else if (!app.isPackaged) {
    mainWindow.loadURL('http://localhost:5173')
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'))
  }
}

app.whenReady().then(() => {
  quizDataPath = ensureQuizDataFile()
  ipcMain.handle('quiz:read', async () => {
    if (!quizDataPath) {
      return null
    }
    try {
      const fileContents = fs.readFileSync(quizDataPath, 'utf8')
      return JSON.parse(fileContents)
    } catch {
      return null
    }
  })
  ipcMain.handle('quiz:path', async () => quizDataPath)

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
