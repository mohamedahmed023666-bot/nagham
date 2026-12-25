const { app, BrowserWindow, dialog } = require("electron");
const path = require("node:path");
const { autoUpdater } = require("electron-updater");

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180,
    height: 820,
    minWidth: 760,
    minHeight: 600,
    backgroundColor: "#160506",
    title: "نغم | مشغل موسيقى",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, "..", "index.html"));
  mainWindow.on("closed", () => { mainWindow = null; });
}

function setupAutoUpdates() {
  if (!app.isPackaged) return;

  autoUpdater.autoDownload = true;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("checking-for-update", () => {
    console.log("[Nagham] Checking for updates...");
  });

  autoUpdater.on("update-available", (info) => {
    console.log("[Nagham] Update available:", info.version);
  });

  autoUpdater.on("update-not-available", () => {
    console.log("[Nagham] App is up to date.");
  });

  autoUpdater.on("error", (error) => {
    console.error("[Nagham] Update error:", error);
  });

  autoUpdater.on("update-downloaded", async (info) => {
    const result = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["إعادة التشغيل والتحديث", "لاحقًا"],
      defaultId: 0,
      cancelId: 1,
      title: "تحديث نغم جاهز",
      message: "تم تنزيل الإصدار " + info.version,
      detail: "أعد تشغيل نغم الآن لتثبيت التحديث. يمكنك اختيار لاحقًا وسيتم تثبيته عند إغلاق البرنامج."
    });

    if (result.response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  autoUpdater.checkForUpdates().catch((error) => {
    console.error("[Nagham] Could not check for updates:", error);
  });

  setInterval(() => {
    autoUpdater.checkForUpdates().catch((error) => {
      console.error("[Nagham] Update check failed:", error);
    });
  }, 4 * 60 * 60 * 1000);
}

app.whenReady().then(() => {
  createWindow();
  setupAutoUpdates();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
