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

// Keyboard state
const keys = {};

// Handle key presses
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Update paddle positions based on keyboard input
function updatePaddles() {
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
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw center line
    ctx.strokeStyle = '#fff';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles
    ctx.fillStyle = '#fff';
    ctx.fillRect(leftPaddle.x, leftPaddle.y, leftPaddle.width, leftPaddle.height);
    ctx.fillRect(rightPaddle.x, rightPaddle.y, rightPaddle.width, rightPaddle.height);

    // Draw ball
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

