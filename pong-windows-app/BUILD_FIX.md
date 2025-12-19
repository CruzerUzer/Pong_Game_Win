# Fix for Build Error

The build error you encountered is due to Windows requiring administrator privileges to create symbolic links. I've fixed this by disabling code signing.

## Solution Applied

I've updated `package.json` to disable code signing by adding `"sign": false` to the Windows build configuration. This will skip the code signing step that was causing the symbolic link error.

## Try Building Again

1. **Clear the electron-builder cache** (PowerShell command):
   ```powershell
   Remove-Item -Path "$env:LOCALAPPDATA\electron-builder\Cache\winCodeSign" -Recurse -Force -ErrorAction SilentlyContinue
   ```
   
   Or if using Command Prompt (cmd):
   ```cmd
   rmdir /s /q "%LOCALAPPDATA%\electron-builder\Cache\winCodeSign"
   ```

2. **Navigate to the project folder**:
   ```powershell
   cd "C:\Users\adafar\Documents\Cursor\vibe-project\pong-windows-app"
   ```

3. **Run the build again**:
   ```powershell
   npm run build-win
   ```

## Alternative: Run as Administrator

If you still encounter issues, you can run PowerShell as Administrator:

1. Right-click on PowerShell
2. Select "Run as administrator"
3. Navigate to the project folder and run the build

## What Changed

- Added `"sign": false` to the `win` section in `package.json`
- This disables code signing, which was trying to extract files with symbolic links
- Your app will still build and work perfectly, just without a digital signature (which is fine for personal use)

## Note

The app will still work perfectly without code signing. Code signing is only needed if you want to distribute the app commercially or avoid Windows security warnings. For personal use, unsigned apps work fine (you may just see a "Windows protected your PC" warning the first time you run it, which you can click "More info" and "Run anyway" to bypass).
