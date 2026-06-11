const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

function createWindow() {
    const win = new BrowserWindow({
        width: 1000, height: 700,
        autoHideMenuBar: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    win.loadFile('public/index.html');
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());

ipcMain.handle('dialog:openFolder', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openDirectory'] });
    return canceled ? { path: null } : { path: filePaths[0] };
});

ipcMain.handle('build:tree', async (event, { tree, destination }) => {
    try {
        if (!fs.existsSync(destination)) fs.mkdirSync(destination, { recursive: true });
        
        const lines = tree.split('\n');
        const pathStack = [];
        
        for (let line of lines) {
            if (!line.trim()) continue;
            
            // 1. Strip the ASCII tree branches
            const strippedLine = line.replace(/^[ \t│├└─]+/, '');
            const indentLevel = line.length - strippedLine.length;
            
            // 2. SMART CLEANER: Remove AI comments and extra spaces
            let name = strippedLine
                .replace(/\s*\(.*\)$/, '')      // Removes trailing (Comments)
                .replace(/\s+(#|\/\/).*$/, '')  // Removes # or // comments
                .replace(/\s{2,}.*$/, '')       // Removes descriptions aligned with multiple spaces
                .trim();
            
            // If the line was just a spacer or comment, skip it
            if (!name) continue;
            
            // 3. Folder depth tracking
            while (pathStack.length > 0 && pathStack[pathStack.length - 1].indent >= indentLevel) {
                pathStack.pop();
            }
            
            let currentDir = destination;
            if (pathStack.length > 0) currentDir = pathStack[pathStack.length - 1].path;
            
            // 4. Determine if it is a folder or file
            const isDir = name.endsWith('/') || (!name.includes('.') && !name.startsWith('.'));
            const fullPath = path.join(currentDir, isDir ? name.replace(/\/$/, '') : name);
            
            // 5. Create the structure
            if (isDir) {
                if (!fs.existsSync(fullPath)) fs.mkdirSync(fullPath, { recursive: true });
                pathStack.push({ indent: indentLevel, path: fullPath });
            } else {
                if (!fs.existsSync(fullPath)) fs.writeFileSync(fullPath, '');
            }
        }
        return { success: true };
    } catch (e) { 
        return { success: false, error: e.message }; 
    }
});