const { app, BrowserWindow } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

function createWindow() {
    const win = new BrowserWindow({
        width: 500,
        height: 700,
        resizable: false, // שומר על העיצוב המיוחד שלך שלא יתעוות
        webPreferences: {
            nodeIntegration: true,
        },
        icon: path.join(__dirname, 'public/logo192.png') // אם יש לך אייקון
    });

    // בייצור הוא טוען את קובץ ה-index.html שנבנה
    win.loadURL(
        isDev
            ? 'http://localhost:3000'
            : `file://${path.join(__dirname, 'build/index.html')}`
    );

    // הסרת תפריט עליון למראה אפליקציה נקי
    win.setMenu(null);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});