var objShell = new ActiveXObject("WScript.Shell");
var fso      = new ActiveXObject("Scripting.FileSystemObject");
var strFolder = fso.GetAbsolutePathName("."); // C:\Users\ASUS\OneDrive\Desktop\FS PROJECT

var cmd1 = 'cmd.exe /c start "Test Backend 1" cmd.exe /c "cd /d \\"' + strFolder + '\\backend\\" && echo YES1 > out1.txt"';
var cmd2 = 'cmd.exe /c start "Test Backend 2" cmd.exe /c "cd /d \\"' + strFolder + '\\backend" && echo YES2 > out2.txt"';
var cmd3 = 'cmd.exe /c start "Test Backend 3" cmd.exe /c "cd /d ""' + strFolder + '\\backend"" && echo YES3 > out3.txt"';
var cmd4 = 'cmd.exe /c start "Test Backend 4" cmd.exe /c "cd /d "' + strFolder + '\\backend" && echo YES4 > out4.txt"';

try { objShell.Run(cmd1, 1, false); } catch(e) {}
try { objShell.Run(cmd2, 1, false); } catch(e) {}
try { objShell.Run(cmd3, 1, false); } catch(e) {}
try { objShell.Run(cmd4, 1, false); } catch(e) {}
