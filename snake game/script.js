// script.js
// Game variables
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');
const highScoreElement = document.getElementById('high-score');
const finalScoreElement = document.getElementById('final-score');
const speedElement = document.getElementById('speed');
const gameOverElement = document.getElementById('game-over');
const gameStartElement = document.getElementById('game-start');

// Game state
let snake = [];
let food = {};
let direction = 'right';
let nextDirection = 'right';
let gameSpeed = 150; // milliseconds
let score = 0;
let highScore = localStorage.getItem('snakeHighScore') || 0;
let gameRunning = false;
let gameLoop;
let gridSize = 20;
let gridWidth = canvas.width / gridSize;
let gridHeight = canvas.height / gridSize;

// Initialize high score display
highScoreElement.textContent = highScore;

// Game elements
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const startGameBtn = document.getElementById('start-game-btn');
const playAgainBtn = document.getElementById('play-again-btn');

// Speed buttons
const slowSpeedBtn = document.getElementById('slow-speed');
const normalSpeedBtn = document.getElementById('normal-speed');
const fastSpeedBtn = document.getElementById('fast-speed');

// Mobile control buttons
const upBtn = document.getElementById('up-btn');
const downBtn = document.getElementById('down-btn');
const leftBtn = document.getElementById('left-btn');
const rightBtn = document.getElementById('right-btn');

// Initialize game
function initGame() {
    // Create initial snake
    snake = [
        {x: 5, y: 10},
        {x: 4, y: 10},
        {x: 3, y: 10}
    ];
    
    // Create first food
    createFood();
    
    // Reset game state
    direction = 'right';
    nextDirection = 'right';
    score = 0;
    scoreElement.textContent = score;
    speedElement.textContent = 'Normal';
    
    // Hide game over screen
    gameOverElement.style.display = 'none';
    gameStartElement.style.display = 'none';
    
    // Draw initial state
    draw();
}

// Create food at random position
function createFood() {
    food = {
        x: Math.floor(Math.random() * gridWidth),
        y: Math.floor(Math.random() * gridHeight)
    };
    
    // Make sure food doesn't appear on snake
    for (let segment of snake) {
        if (segment.x === food.x && segment.y === food.y) {
            return createFood();
        }
    }
}

// Draw game elements
function draw() {
    // Clear canvas
    ctx.fillStyle = '#1e272e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw grid
    drawGrid();
    
    // Draw snake
    for (let i = 0; i < snake.length; i++) {
        // Snake head
        if (i === 0) {
            ctx.fillStyle = '#00b894';
            ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize, gridSize);
            
            // Draw eyes on head
            ctx.fillStyle = '#000';
            let eyeSize = gridSize / 5;
            
            // Adjust eye position based on direction
            let leftEyeX, leftEyeY, rightEyeX, rightEyeY;
            
            if (direction === 'right') {
                leftEyeX = snake[i].x * gridSize + gridSize - eyeSize * 2;
                leftEyeY = snake[i].y * gridSize + eyeSize * 2;
                rightEyeX = snake[i].x * gridSize + gridSize - eyeSize * 2;
                rightEyeY = snake[i].y * gridSize + gridSize - eyeSize * 3;
            } else if (direction === 'left') {
                leftEyeX = snake[i].x * gridSize + eyeSize;
                leftEyeY = snake[i].y * gridSize + eyeSize * 2;
                rightEyeX = snake[i].x * gridSize + eyeSize;
                rightEyeY = snake[i].y * gridSize + gridSize - eyeSize * 3;
            } else if (direction === 'up') {
                leftEyeX = snake[i].x * gridSize + eyeSize * 2;
                leftEyeY = snake[i].y * gridSize + eyeSize;
                rightEyeX = snake[i].x * gridSize + gridSize - eyeSize * 3;
                rightEyeY = snake[i].y * gridSize + eyeSize;
            } else { // down
                leftEyeX = snake[i].x * gridSize + eyeSize * 2;
                leftEyeY = snake[i].y * gridSize + gridSize - eyeSize * 2;
                rightEyeX = snake[i].x * gridSize + gridSize - eyeSize * 3;
                rightEyeY = snake[i].y * gridSize + gridSize - eyeSize * 2;
            }
            
            ctx.fillRect(leftEyeX, leftEyeY, eyeSize, eyeSize);
            ctx.fillRect(rightEyeX, rightEyeY, eyeSize, eyeSize);
        } 
        // Snake body
        else {
            // Gradient from head to tail
            let colorValue = 150 - (i * 10);
            if (colorValue < 50) colorValue = 50;
            ctx.fillStyle = `rgb(0, ${colorValue}, 100)`;
            ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize, gridSize);
            
            // Body pattern
            ctx.fillStyle = `rgba(0, ${colorValue + 30}, 130, 0.5)`;
            ctx.fillRect(snake[i].x * gridSize + 3, snake[i].y * gridSize + 3, gridSize - 6, gridSize - 6);
        }
        
        // Draw border around each segment
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 1;
        ctx.strokeRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize, gridSize);
    }
    
    // Draw food
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 2,
        food.y * gridSize + gridSize / 2,
        gridSize / 2,
        0,
        Math.PI * 2
    );
    ctx.fill();
    
    // Draw food shine effect
    ctx.fillStyle = '#ff9f9f';
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize / 3,
        food.y * gridSize + gridSize / 3,
        gridSize / 6,
        0,
        Math.PI * 2
    );
    ctx.fill();
}

// Draw grid on canvas
function drawGrid() {
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    
    // Vertical lines
    for (let x = 0; x <= canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

// Update game state
function update() {
    // Update direction
    direction = nextDirection;
    
    // Calculate new head position
    let head = {...snake[0]};
    
    switch(direction) {
        case 'up':
            head.y -= 1;
            break;
        case 'down':
            head.y += 1;
            break;
        case 'left':
            head.x -= 1;
            break;
        case 'right':
            head.x += 1;
            break;
    }
    
    // Check for wall collision
    if (head.x < 0 || head.x >= gridWidth || head.y < 0 || head.y >= gridHeight) {
        gameOver();
        return;
    }
    
    // Check for self collision
    for (let segment of snake) {
        if (head.x === segment.x && head.y === segment.y) {
            gameOver();
            return;
        }
    }
    
    // Add new head to snake
    snake.unshift(head);
    
    // Check for food collision
    if (head.x === food.x && head.y === food.y) {
        // Increase score
        score += 10;
        scoreElement.textContent = score;
        
        // Update high score if needed
        if (score > highScore) {
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem('snakeHighScore', highScore);
        }
        
        // Create new food
        createFood();
        
        // Increase speed every 5 foods
        if (score % 50 === 0 && gameSpeed > 50) {
            gameSpeed -= 20;
            clearInterval(gameLoop);
            gameLoop = setInterval(gameStep, gameSpeed);
            speedElement.textContent = 'Fast';
        } else if (score % 50 === 0 && gameSpeed <= 50) {
            speedElement.textContent = 'Very Fast';
        }
    } else {
        // Remove tail if no food eaten
        snake.pop();
    }
    
    // Draw updated game
    draw();
}

// Game step function
function gameStep() {
    update();
}

// Start game
function startGame() {
    if (gameRunning) return;
    
    gameRunning = true;
    initGame();
    gameLoop = setInterval(gameStep, gameSpeed);
    
    // Update button states
    startBtn.disabled = true;
    pauseBtn.disabled = false;
}

// Pause game
function pauseGame() {
    if (!gameRunning) return;
    
    gameRunning = false;
    clearInterval(gameLoop);
    
    // Update button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

// Reset game
function resetGame() {
    pauseGame();
    initGame();
    gameStartElement.style.display = 'flex';
}

// Game over
function gameOver() {
    gameRunning = false;
    clearInterval(gameLoop);
    
    // Update final score
    finalScoreElement.textContent = score;
    
    // Show game over screen
    gameOverElement.style.display = 'flex';
    
    // Update button states
    startBtn.disabled = false;
    pauseBtn.disabled = true;
}

// Change game speed
function changeSpeed(speed) {
    // Update active button
    slowSpeedBtn.classList.remove('active');
    normalSpeedBtn.classList.remove('active');
    fastSpeedBtn.classList.remove('active');
    
    // Set speed
    if (speed === 'slow') {
        gameSpeed = 200;
        slowSpeedBtn.classList.add('active');
        speedElement.textContent = 'Slow';
    } else if (speed === 'fast') {
        gameSpeed = 100;
        fastSpeedBtn.classList.add('active');
        speedElement.textContent = 'Fast';
    } else {
        gameSpeed = 150;
        normalSpeedBtn.classList.add('active');
        speedElement.textContent = 'Normal';
    }
    
    // Update game loop if running
    if (gameRunning) {
        clearInterval(gameLoop);
        gameLoop = setInterval(gameStep, gameSpeed);
    }
}

// Handle keyboard input
function handleKeyDown(e) {
    // Prevent default behavior for arrow keys
    if ([37, 38, 39, 40].includes(e.keyCode)) {
        e.preventDefault();
    }
    
    switch(e.key) {
        case 'ArrowUp':
            if (direction !== 'down') nextDirection = 'up';
            break;
        case 'ArrowDown':
            if (direction !== 'up') nextDirection = 'down';
            break;
        case 'ArrowLeft':
            if (direction !== 'right') nextDirection = 'left';
            break;
        case 'ArrowRight':
            if (direction !== 'left') nextDirection = 'right';
            break;
        case ' ':
            if (gameRunning) {
                pauseGame();
            } else {
                startGame();
            }
            break;
    }
}

// Event listeners
startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', pauseGame);
resetBtn.addEventListener('click', resetGame);
startGameBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', startGame);

// Speed controls
slowSpeedBtn.addEventListener('click', () => changeSpeed('slow'));
normalSpeedBtn.addEventListener('click', () => changeSpeed('normal'));
fastSpeedBtn.addEventListener('click', () => changeSpeed('fast'));

// Mobile controls
upBtn.addEventListener('click', () => { if (direction !== 'down') nextDirection = 'up'; });
downBtn.addEventListener('click', () => { if (direction !== 'up') nextDirection = 'down'; });
leftBtn.addEventListener('click', () => { if (direction !== 'right') nextDirection = 'left'; });
rightBtn.addEventListener('click', () => { if (direction !== 'left') nextDirection = 'right'; });

// Keyboard controls
document.addEventListener('keydown', handleKeyDown);

// Initialize the game on load
window.addEventListener('load', () => {
    initGame();
    gameStartElement.style.display = 'flex';
});

// Touch controls for mobile (prevent scrolling when using arrow buttons)
document.querySelectorAll('.control-btn').forEach(button => {
    button.addEventListener('touchstart', (e) => {
        e.preventDefault();
        button.click();
    });
});