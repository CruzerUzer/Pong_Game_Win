# Pong Game

A simple Pong game built with HTML, CSS, and JavaScript.

## How to Play

1. Open `index.html` in your web browser
2. **Left Player** controls:
   - `W` - Move paddle up
   - `S` - Move paddle down
3. **Right Player** controls:
   - `↑` (Arrow Up) - Move paddle up
   - `↓` (Arrow Down) - Move paddle down 
4. Hit the ball with your paddle to keep it in play
5. Score points when the ball passes your opponent's paddle

## Architecture

The game uses a simple, single-file architecture:

- **index.html** - The main HTML structure with a canvas element for drawing
- **style.css** - Basic styling to make the game look nice
- **game.js** - All game logic in one file:
  - Canvas setup and drawing
  - Paddle objects (left and right)
  - Ball physics and movement
  - Collision detection
  - Keyboard input handling
  - Score tracking
  - Game loop using `requestAnimationFrame`

## How It Works

1. The game uses HTML5 Canvas to draw graphics
2. A game loop runs continuously, updating positions and redrawing
3. Keyboard events control paddle movement
4. Collision detection checks if the ball hits paddles or walls
5. When the ball goes off-screen, a point is scored and the ball resets

## Files

- `index.html` - Main HTML file
- `style.css` - Styling
- `game.js` - Game logic