const { app, BrowserWindow, dialog } = require("electron");
const path = require("node:path");
const { autoUpdater } = require("electron-updater");

let mainWindow;
let updatePromptOpen = false;
let updateDownloadStarted = false;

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

async function askToDownloadUpdate(info) {
  if (updatePromptOpen || updateDownloadStarted) return;
  updatePromptOpen = true;

  try {
    const result = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["تنزيل التحديث الآن", "لاحقًا"],
      defaultId: 0,
      cancelId: 1,
      title: "يتوفر تحديث جديد لنغم",
      message: "الإصدار " + info.version + " متاح الآن.",
      detail: "هل تريد تنزيل التحديث؟ لن يتم تنزيله إلا بعد موافقتك."
    });

    if (result.response === 0) {
      updateDownloadStarted = true;
      await autoUpdater.downloadUpdate();
    }
  } catch (error) {
    console.error("[Nagham] Update download failed:", error);
    updateDownloadStarted = false;
  } finally {
    updatePromptOpen = false;
  }
}

function setupAutoUpdates() {
  if (!app.isPackaged) return;

  // لا يبدأ تنزيل أي إصدار جديد قبل موافقة المستخدم.
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;

  autoUpdater.on("update-available", (info) => {
    console.log("[Nagham] Update available:", info.version);
    askToDownloadUpdate(info);
  });

  autoUpdater.on("update-not-available", () => {
    console.log("[Nagham] App is up to date.");
  });

  autoUpdater.on("download-progress", (progress) => {
    console.log("[Nagham] Update download:", Math.round(progress.percent) + "%");
  });

  autoUpdater.on("update-downloaded", async (info) => {
    const result = await dialog.showMessageBox(mainWindow, {
      type: "info",
      buttons: ["إعادة التشغيل والتحديث", "لاحقًا"],
      defaultId: 0,
      cancelId: 1,
      title: "تحديث نغم جاهز",
      message: "تم تنزيل الإصدار " + info.version,
      detail: "اختر إعادة التشغيل لتثبيت التحديث الآن، أو لاحقًا وسيتم تثبيته عند إغلاق البرنامج."
    });

    if (result.response === 0) {
      autoUpdater.quitAndInstall();
    }
  });

  autoUpdater.on("error", (error) => {
    console.error("[Nagham] Update error:", error);
  });

  const checkForUpdates = () => {
    autoUpdater.checkForUpdates().catch((error) => {
      console.error("[Nagham] Could not check for updates:", error);
    });
  };

  checkForUpdates();
  setInterval(checkForUpdates, 4 * 60 * 60 * 1000);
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
