var box = document.getElementById("box");
var target = document.getElementById("target");
var gameArea = document.getElementById("gameArea");
var scoreDisplay = document.getElementById("scoreDisplay");
var levelDisplay = document.getElementById("levelDisplay");
var timerDisplay = document.getElementById("timerDisplay");
var restartBtn = document.getElementById("restartBtn");

var x = 220, y = 150;   // position of the box
var speed = 10;         //number of pixels the box moves per arrow key press
var score = 0;
var level = 1;
var targetSize = 40;
var gameOver = false;
var levelTime = 25;
var timer;
var timeLeft;

function updateTargetSize(size) {
    target.style.width = size + "px";
    target.style.height = size + "px";
}

function placeTarget() {
    var maxX = gameArea.clientWidth - target.offsetWidth;
    var maxY = gameArea.clientHeight - target.offsetHeight;
    var tx = Math.floor(Math.random() * maxX);
    var ty = Math.floor(Math.random() * maxY);
    target.style.left = tx + "px";
    target.style.top = ty + "px";
}

function startLevelTimer() {
    clearInterval(timer);
    timeLeft = levelTime;
    timerDisplay.innerText = "Time: " + timeLeft;

    timer = setInterval(function () {
        if (gameOver) return;

        timeLeft--;
        timerDisplay.innerText = "Time left: " + timeLeft + "s";

        if (timeLeft <= 0) {
            clearInterval(timer);
            gameOver = true;
            Swal.fire({
                icon: 'error',
                title: 'Out!',
                text: 'Time is up for Level ' + level,
                confirmButtonText: 'Restart Game'
            }).then(function () {
                restartBtn.style.display = "inline-block";
            });
        }
    }, 1000);
}

placeTarget();
startLevelTimer();

document.addEventListener("keydown", function (e) {
    if (gameOver) return;

    var maxX = gameArea.clientWidth - box.offsetWidth;
    var maxY = gameArea.clientHeight - box.offsetHeight;

    if (e.key === "ArrowRight") x += speed;
    if (e.key === "ArrowLeft") x -= speed;
    if (e.key === "ArrowUp") y -= speed;
    if (e.key === "ArrowDown") y += speed;

    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x > maxX) x = maxX;
    if (y > maxY) y = maxY;

    box.style.left = x + "px";
    box.style.top = y + "px";

    checkCollision();
});

function checkCollision() {
    var boxRect = box.getBoundingClientRect();
    var targetRect = target.getBoundingClientRect();

    if (
        boxRect.left < targetRect.right &&
        boxRect.right > targetRect.left &&
        boxRect.top < targetRect.bottom &&
        boxRect.bottom > targetRect.top
    ) {
        score++;
        scoreDisplay.innerText = "Score: " + score;

        animateBox();
        placeTarget();

        if (level === 1 && score >= 5) {
            level = 2;
            levelDisplay.innerText = "Level: " + level;
            speed = 15;
            targetSize = 30;
            updateTargetSize(targetSize);
            startLevelTimer();
            Swal.fire({
                icon: 'success',
                title: 'Level 1 Complete!',
                text: 'Now Level 2: Faster & Smaller Target',
                confirmButtonText: 'Continue'
            });
        }
        else if (level === 2 && score >= 10) {
            level = 3;
            levelDisplay.innerText = "Level: " + level;
            speed = 20;
            targetSize = 20;
            updateTargetSize(targetSize);
            startLevelTimer();
            Swal.fire({
                icon: 'success',
                title: 'Level 2 Complete!',
                text: 'Now Level 3: Fastest & Smallest Target',
                confirmButtonText: 'Continue'
            });
        }
        else if (level === 3 && score >= 15) {
            gameOver = true;
            clearInterval(timer);
            Swal.fire({
                icon: 'success',
                title: 'You Won!',
                text: 'Final Score: ' + score,
                confirmButtonText: 'Restart Game'
            }).then(function () {
                restartBtn.style.display = "inline-block";
            });
        }
    }
}

function animateBox() {
    box.style.backgroundColor = "#FFD700";
    setTimeout(function () {
        box.style.backgroundColor = "#6a1b9a";
        box.style.transform = "scale(1)";
    }, 200);
}

restartBtn.addEventListener("click", function () {
    x = 220; y = 150;
    speed = 10;
    score = 0;
    level = 1;
    targetSize = 40;
    gameOver = false;
    scoreDisplay.innerText = "Score: " + score;
    levelDisplay.innerText = "Level: " + level;
    timerDisplay.innerText = "Time: " + levelTime;
    box.style.left = x + "px";
    box.style.top = y + "px";
    box.style.backgroundColor = "#6a1b9a";
    box.style.transform = "scale(1)";
    updateTargetSize(targetSize);
    placeTarget();

    restartBtn.style.display = "none";

    startLevelTimer();
});
