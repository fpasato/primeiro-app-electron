require('electron-reload')(__dirname);

const { app, BrowserWindow} = require('electron')


const createWindow = () => {
    const win = new BrowserWindow({
        widht: 800,
        height: 600
    })

    win.loadFile('renderer/index.html')
}

app.whenReady().then(() => {
  createWindow()
})