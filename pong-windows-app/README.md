# Pong Game - Windows Application

A standalone Windows 11 application version of the Pong game, built with Electron.

## Features

- **Two-player Pong game** with customizable player names
- **Customizable paddle colors** for each player
- **Customizable background color**
- **Pause/Resume functionality** (Spacebar or button)
- **Score tracking** with player names
- **Native Windows application** - no browser needed!

## Prerequisites

Before you can build or run this application, you need to have Node.js installed on your computer.

1. Download and install Node.js from [https://nodejs.org/](https://nodejs.org/)
   - Choose the LTS (Long Term Support) version
   - This will also install npm (Node Package Manager)

## Installation & Setup

1. **Open a terminal/command prompt** in the `pong-windows-app` folder

2. **Install dependencies:**
   ```bash
   npm install
   ```
   This will install Electron and electron-builder, which are needed to run and build the app.

## Running the Application

To run the application in development mode:

```bash
npm start
```

This will open the Pong game in a window. You can play immediately!

## Building a Windows Installer

To create a standalone Windows installer (.exe file):

```bash
npm run build-win
```

This will:
- Create a `dist` folder
- Generate a Windows installer (.exe file) that you can distribute
- The installer will be located in the `dist` folder

After building, you can find the installer at:
```
dist/Pong Game Setup X.X.X.exe
```

You can run this installer on any Windows 11 computer to install the game.

## How to Play

- **Left Player Controls:**
  - `W` - Move paddle up
  - `S` - Move paddle down

- **Right Player Controls:**
  - `↑` (Arrow Up) - Move paddle up
  - `↓` (Arrow Down) - Move paddle down

- **Pause:**
  - Press `Spacebar` or click the "Pause" button

## Customization

- **Player Names:** Type in the text boxes to change player names (max 15 characters)
- **Paddle Colors:** Click the color pickers to change each paddle's color
- **Background Color:** Click the background color picker to change the game area color

All changes apply immediately while playing!

## Project Structure

```
pong-windows-app/
├── main.js          # Electron main process (window management)
├── index.html       # Game HTML structure
├── style.css        # Game styling
├── game.js          # Game logic
├── package.json     # Project configuration and dependencies
└── README.md        # This file
```

## Troubleshooting

**If `npm install` fails:**
- Make sure you have Node.js installed
- Try running the command prompt as Administrator
- Check your internet connection

**If the app doesn't start:**
- Make sure you ran `npm install` first
- Check that you're in the `pong-windows-app` directory
- Try deleting `node_modules` folder and running `npm install` again

**If the build fails:**
- Make sure all dependencies are installed (`npm install`)
- Check that you have enough disk space
- Try running the command prompt as Administrator

## Notes

- The application window is resizable (minimum 800x600)
- You can add a custom icon by placing an `icon.ico` file in the `pong-windows-app` folder
- The built installer will be quite large (~100MB+) because it includes the Electron runtime

## License

MIT



