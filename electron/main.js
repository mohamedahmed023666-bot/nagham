const { app, BrowserWindow } = require("electron");
const path = require("node:path");
function createWindow(){
  const win = new BrowserWindow({width:1180,height:820,minWidth:760,minHeight:600,backgroundColor:"#160506",title:"نغم | مشغل موسيقى",autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true}});
  win.loadFile(path.join(__dirname,"..","index.html"));
}
app.whenReady().then(()=>{createWindow();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});
