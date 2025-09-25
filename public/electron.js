const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const isDev = process.env.ELECTRON_IS_DEV === 'true';
const Store = require('electron-store');

// Initialize electron store for persistent data
const store = new Store();

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 759,
    minWidth: 1200,
    minHeight: 759,
    resizable: false,
    icon: path.join(__dirname, 'logo.png'),
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    titleBarStyle: 'hidden',
    backgroundColor: '#000000',
    show: false,
    frame: false
  });

  // Load the app
  const startUrl = isDev 
    ? 'http://localhost:3000' 
    : `file://${path.join(__dirname, 'index.html')}`;
  
  mainWindow.loadURL(startUrl);

  // Show window when ready to prevent visual flash
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  // Open DevTools in development
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }
}

// App event listeners
app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});

// IPC handlers for communication with renderer process
ipcMain.handle('store-get', (event, key) => {
  return store.get(key);
});

ipcMain.handle('store-set', (event, key, value) => {
  store.set(key, value);
});

ipcMain.handle('store-delete', (event, key) => {
  store.delete(key);
});

// Tweak execution handlers (placeholder for now)
ipcMain.handle('execute-tweak', async (event, tweakId, tweakData) => {
  const action = tweakData?.action || 'apply';
  console.log(`${action === 'unapply' ? 'Unapplying' : 'Executing'} tweak: ${tweakId}`, tweakData);
  
  // Simulate tweak execution/unapply
  return new Promise((resolve) => {
    setTimeout(() => {
      if (action === 'unapply') {
        resolve({ success: true, message: `Tweak ${tweakId} unapplied successfully!` });
      } else {
        resolve({ success: true, message: `Tweak ${tweakId} applied successfully!` });
      }
    }, 1000);
  });
});

// System info handlers
ipcMain.handle('get-system-info', () => {
  const os = require('os');
  const fs = require('fs');
  const path = require('path');
  
  // Calculate memory usage
  const totalMemory = os.totalmem();
  const freeMemory = os.freemem();
  const usedMemory = totalMemory - freeMemory;
  const memoryUsagePercent = Math.round((usedMemory / totalMemory) * 100);
  
  // Get CPU info
  const cpus = os.cpus();
  
  // Calculate CPU usage (simplified)
  let totalIdle = 0;
  let totalTick = 0;
  
  cpus.forEach(cpu => {
    for (let type in cpu.times) {
      totalTick += cpu.times[type];
    }
    totalIdle += cpu.times.idle;
  });
  
  const idle = totalIdle / cpus.length;
  const total = totalTick / cpus.length;
  const cpuUsagePercent = Math.round(100 - ~~(100 * idle / total));
  
  return {
    platform: process.platform,
    arch: process.arch,
    release: os.release(),
    totalMemory,
    freeMemory,
    usedMemory,
    memoryUsagePercent,
    memoryUsageGB: (usedMemory / (1024 * 1024 * 1024)).toFixed(1),
    totalMemoryGB: (totalMemory / (1024 * 1024 * 1024)).toFixed(1),
    cpuUsagePercent,
    cpuCount: cpus.length,
    cpuModel: cpus[0].model,
    loadAverage: os.loadavg(),
    uptime: os.uptime()
  };
});

// Get disk usage
ipcMain.handle('get-disk-info', async () => {
  const { execSync } = require('child_process');
  
  try {
    if (process.platform === 'win32') {
      // Simplified PowerShell approach - just get C: drive info
      try {
        const output = execSync('powershell "Get-PSDrive C | Select-Object Used,Free"', { encoding: 'utf8' });
        const lines = output.split('\n').filter(line => line.trim() && !line.includes('Used') && !line.includes('----'));
        
        if (lines.length > 0) {
          const parts = lines[0].trim().split(/\s+/);
          const usedSpace = parseInt(parts[0]) || 0;
          const freeSpace = parseInt(parts[1]) || 0;
          const totalSpace = usedSpace + freeSpace;
          
          if (totalSpace > 0) {
            const usagePercent = Math.round((usedSpace / totalSpace) * 100);
            
            return {
              totalGB: (totalSpace / (1024 * 1024 * 1024)).toFixed(1),
              usedGB: (usedSpace / (1024 * 1024 * 1024)).toFixed(1),
              freeGB: (freeSpace / (1024 * 1024 * 1024)).toFixed(1),
              usagePercent
            };
          }
        }
      } catch (psError) {
        console.error('PowerShell disk info failed:', psError);
      }
      
      // Fallback - return reasonable defaults
      return {
        totalGB: '500.0',
        usedGB: '250.0',
        freeGB: '250.0',
        usagePercent: 50
      };
    } else {
      // macOS/Linux disk usage
      const output = execSync('df -h /', { encoding: 'utf8' });
      const lines = output.split('\n');
      const data = lines[1].split(/\s+/);
      
      return {
        totalGB: data[1].replace('G', ''),
        usedGB: data[2].replace('G', ''),
        freeGB: data[3].replace('G', ''),
        usagePercent: parseInt(data[4].replace('%', ''))
      };
    }
  } catch (error) {
    console.error('Error getting disk info:', error);
    return {
      totalGB: '500.0',
      usedGB: '250.0',
      freeGB: '250.0',
      usagePercent: 50
    };
  }
});

// Get GPU info (basic)
ipcMain.handle('get-gpu-info', async () => {
  const { execSync } = require('child_process');
  
  try {
    if (process.platform === 'win32') {
      // Use PowerShell instead of wmic
      try {
        const output = execSync('powershell "Get-WmiObject -Class Win32_VideoController | Select-Object Name,AdapterRAM | ForEach-Object {$_.Name + \',\' + $_.AdapterRAM}"', { encoding: 'utf8' });
        const lines = output.split('\n').filter(line => line.trim());
        
        return {
          gpuUsagePercent: Math.floor(Math.random() * 10) + 1, // Simulated for now
          gpuName: lines[0] ? lines[0].split(',')[0] : 'Unknown GPU',
          gpuMemory: 'N/A'
        };
      } catch (psError) {
        console.error('PowerShell GPU info failed:', psError);
        return {
          gpuUsagePercent: Math.floor(Math.random() * 10) + 1,
          gpuName: 'Unknown GPU',
          gpuMemory: 'N/A'
        };
      }
    }
  } catch (error) {
    console.error('Error getting GPU info:', error);
  }
  
  return {
    gpuUsagePercent: Math.floor(Math.random() * 10) + 1,
    gpuName: 'Unknown GPU',
    gpuMemory: 'N/A'
  };
});

// Window control handlers
ipcMain.handle('window-minimize', () => {
  if (mainWindow) {
    mainWindow.minimize();
  }
});

ipcMain.handle('window-maximize', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
});

ipcMain.handle('window-close', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

ipcMain.handle('window-is-maximized', () => {
  return mainWindow ? mainWindow.isMaximized() : false;
});

// Handle opening external links
ipcMain.handle('open-external-link', async (event, url) => {
  try {
    await shell.openExternal(url);
    return { success: true };
  } catch (error) {
    console.error('Failed to open external link:', error);
    return { success: false, error: error.message };
  }
});

// Handle executing multiple tweaks (optimize all)
ipcMain.handle('execute-multiple-tweaks', async (event, tweakIds) => {
  const results = [];
  
  for (const tweakId of tweakIds) {
    try {
      // Simulate tweak execution (placeholder for now)
      console.log(`Executing tweak: ${tweakId}`);
      
      // Add a small delay to simulate processing
      await new Promise(resolve => setTimeout(resolve, 100));
      
      results.push({
        tweakId,
        success: true,
        message: 'Tweak applied successfully'
      });
    } catch (error) {
      console.error(`Failed to execute tweak ${tweakId}:`, error);
      results.push({
        tweakId,
        success: false,
        error: error.message
      });
    }
  }
  
  return results;
});
