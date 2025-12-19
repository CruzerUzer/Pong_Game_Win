# How to Build the .exe File

## Step 1: Install Node.js (Required First!)

**You need Node.js installed before you can build the .exe file.**

1. Go to: **https://nodejs.org/**
2. Download the **LTS version** (recommended)
3. Run the installer and follow the setup wizard
4. **Restart your computer** after installation (important!)

## Step 2: Verify Installation

Open a new Command Prompt or PowerShell and type:
```bash
node --version
npm --version
```

If you see version numbers, Node.js is installed correctly!

## Step 3: Install Project Dependencies

1. Open Command Prompt or PowerShell
2. Navigate to the project folder:
   ```bash
   cd "C:\Users\adafar\Documents\Cursor\vibe-project\pong-windows-app"
   ```

3. Install dependencies:
   ```bash
   npm install
   ```
   Wait for this to complete (takes 1-2 minutes)

## Step 4: Build the .exe Installer

Run the build command:
```bash
npm run build-win
```

This will take a few minutes. When it's done, you'll find your installer at:

**`pong-windows-app\dist\Pong Game Setup 1.0.0.exe`**

## What You Get

- **Installer file**: `Pong Game Setup 1.0.0.exe` in the `dist` folder
- You can run this installer on any Windows 11 computer
- The installer will create a desktop shortcut and Start Menu entry

## Troubleshooting

**"npm is not recognized"**
- Node.js is not installed or not in your PATH
- Reinstall Node.js and restart your computer
- Make sure to check "Add to PATH" during installation

**Build fails with errors**
- Make sure you ran `npm install` first
- Try deleting the `node_modules` folder and running `npm install` again
- Check that you have enough disk space (need ~500MB free)

**Can't find the .exe file**
- Look in the `dist` folder inside `pong-windows-app`
- The file will be named something like "Pong Game Setup 1.0.0.exe"



