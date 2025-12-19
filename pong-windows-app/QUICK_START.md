# Quick Start Guide

## First Time Setup (5 minutes)

1. **Install Node.js** (if you don't have it)
   - Go to https://nodejs.org/
   - Download and install the LTS version
   - Restart your computer if prompted

2. **Open Command Prompt or PowerShell**
   - Press `Windows Key + R`
   - Type `cmd` and press Enter
   - Navigate to the project folder:
     ```bash
     cd "C:\Users\adafar\Documents\Cursor\vibe-project\pong-windows-app"
     ```

3. **Install the dependencies**
   ```bash
   npm install
   ```
   Wait for this to finish (may take 1-2 minutes)

4. **Run the game!**
   ```bash
   npm start
   ```

That's it! The game should open in a window.

## To Build an Installer

Once you've tested the game and want to create an installer:

```bash
npm run build-win
```

Wait for it to finish (may take a few minutes). The installer will be in the `dist` folder.

## Need Help?

Check the main README.md file for more detailed information and troubleshooting tips.



