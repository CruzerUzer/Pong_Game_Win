// Get the canvas and its drawing context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 800;
canvas.height = 400;

// Game objects
const paddleHeight = 80;
const paddleWidth = 10;
const ballSize = 10;
const paddleSpeed = 5;

// Left paddle
const leftPaddle = {
    x: 10,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 0
};

// Right paddle
const rightPaddle = {
    x: canvas.width - 20,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 0
};

// Ball
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    size: ballSize,
    speedX: 5,
    speedY: 3
};

// Scores
let leftScore = 0;
let rightScore = 0;

// Game state
let isPaused = false;
let backgroundColor = '#000000';
let leftPaddleColor = '#ffffff';
let rightPaddleColor = '#ffffff';

// Keyboard state
const keys = {};

// Handle key presses
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    // Toggle pause with Spacebar
    if (e.key === ' ') {
        e.preventDefault();
        togglePause();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Pause button functionality
document.getElementById('pauseButton').addEventListener('click', togglePause);

function togglePause() {
    isPaused = !isPaused;
    const pauseButton = document.getElementById('pauseButton');
    const pauseMessage = document.getElementById('pauseMessage');
    
    if (isPaused) {
        pauseButton.textContent = 'Resume';
        pauseMessage.classList.add('show');
    } else {
        pauseButton.textContent = 'Pause';
        pauseMessage.classList.remove('show');
    }
}

// Player name inputs
document.getElementById('leftPlayerName').addEventListener('input', (e) => {
    const name = e.target.value || 'Player 1';
    document.getElementById('leftPlayerNameDisplay').textContent = name;
});

document.getElementById('rightPlayerName').addEventListener('input', (e) => {
    const name = e.target.value || 'Player 2';
    document.getElementById('rightPlayerNameDisplay').textContent = name;
});

// Paddle color pickers
document.getElementById('leftPaddleColor').addEventListener('input', (e) => {
    leftPaddleColor = e.target.value;
});

document.getElementById('rightPaddleColor').addEventListener('input', (e) => {
    rightPaddleColor = e.target.value;
});

// Background color picker
document.getElementById('backgroundColor').addEventListener('input', (e) => {
    backgroundColor = e.target.value;
});

// Update paddle positions based on keyboard input
function updatePaddles() {
    // Don't update if paused
    if (isPaused) {
        leftPaddle.speed = 0;
        rightPaddle.speed = 0;
        return;
    }

    // Left paddle: W (up) and S (down)
    if (keys['w'] || keys['W']) {
        leftPaddle.speed = -paddleSpeed;
    } else if (keys['s'] || keys['S']) {
        leftPaddle.speed = paddleSpeed;
    } else {
        leftPaddle.speed = 0;
    }

    // Right paddle: Arrow Up and Arrow Down
    if (keys['ArrowUp']) {
        rightPaddle.speed = -paddleSpeed;
    } else if (keys['ArrowDown']) {
        rightPaddle.speed = paddleSpeed;
    } else {
        rightPaddle.speed = 0;
    }

    // Move paddles
    leftPaddle.y += leftPaddle.speed;
    rightPaddle.y += rightPaddle.speed;

    // Keep paddles within canvas bounds
    if (leftPaddle.y < 0) leftPaddle.y = 0;
    if (leftPaddle.y + leftPaddle.height > canvas.height) {
        leftPaddle.y = canvas.height - leftPaddle.height;
    }

    if (rightPaddle.y < 0) rightPaddle.y = 0;
    if (rightPaddle.y + rightPaddle.height > canvas.height) {
        rightPaddle.y = canvas.height - rightPaddle.height;
    }
}

// Update ball position and handle collisions
function updateBall() {
    // Don't update if paused
    if (isPaused) return;

    // Move ball
    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // Bounce off top and bottom walls
    if (ball.y <= 0 || ball.y + ball.size >= canvas.height) {
        ball.speedY = -ball.speedY;
    }

    // Check collision with left paddle
    if (ball.x <= leftPaddle.x + leftPaddle.width &&
        ball.x >= leftPaddle.x &&
        ball.y + ball.size >= leftPaddle.y &&
        ball.y <= leftPaddle.y + leftPaddle.height) {
        ball.speedX = Math.abs(ball.speedX); // Make sure it goes right
        // Add slight angle variation based on where ball hits paddle
        const hitPos = (ball.y - leftPaddle.y) / leftPaddle.height;
        ball.speedY = (hitPos - 0.5) * 8;
    }

    // Check collision with right paddle
    if (ball.x + ball.size >= rightPaddle.x &&
        ball.x <= rightPaddle.x + rightPaddle.width &&
        ball.y + ball.size >= rightPaddle.y &&
        ball.y <= rightPaddle.y + rightPaddle.height) {
        ball.speedX = -Math.abs(ball.speedX); // Make sure it goes left
        // Add slight angle variation based on where ball hits paddle
        const hitPos = (ball.y - rightPaddle.y) / rightPaddle.height;
        ball.speedY = (hitPos - 0.5) * 8;
    }

    // Score points
    if (ball.x < 0) {
        rightScore++;
        resetBall();
    } else if (ball.x > canvas.width) {
        leftScore++;
        resetBall();
    }
}

// Reset ball to center
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.speedX = (Math.random() > 0.5 ? 1 : -1) * 5;
    ball.speedY = (Math.random() * 6 - 3);
}

// Draw everything on the canvas
function draw() {
    // Clear canvas with background color
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw center line
    ctx.strokeStyle = '#fff';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles with their colors
    ctx.fillStyle = leftPaddleColor;
    ctx.fillRect(leftPaddle.x, leftPaddle.y, leftPaddle.width, leftPaddle.height);
    
    ctx.fillStyle = rightPaddleColor;
    ctx.fillRect(rightPaddle.x, rightPaddle.y, rightPaddle.width, rightPaddle.height);

    // Draw ball
    ctx.fillStyle = '#fff';
    ctx.fillRect(ball.x, ball.y, ball.size, ball.size);

    // Update score display
    document.getElementById('leftScore').textContent = leftScore;
    document.getElementById('rightScore').textContent = rightScore;
}

// Main game loop
function gameLoop() {
    updatePaddles();
    updateBall();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start the game
gameLoop();



