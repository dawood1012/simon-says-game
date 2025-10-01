function startGame() {
    const colors = ['red', 'green', 'blue', 'yellow'];
    let sequence = [];
    let playerSequence = [];
    let level = 0;
    let gameStarted = false;

    // Fix: Changed selector to match HTML classes
    const buttons = document.querySelectorAll('.box');
    buttons.forEach(button => {
        button.addEventListener('click', handlePlayerClick);
    });

    function handlePlayerClick(event) {
        if (!gameStarted) return;
        const color = event.target.id;
        playerSequence.push(color);
        playSound(color);
        animateButton(color);
        checkPlayerSequence(playerSequence.length - 1);
    }

    function checkPlayerSequence(index) {
        if (playerSequence[index] !== sequence[index]) {
            gameOver();
            return;
        }
        if (playerSequence.length === sequence.length) {
            setTimeout(nextLevel, 1000);
        }
    }

    function nextLevel() {
        playerSequence = [];
        level++;
        document.querySelector('#level-title').textContent = `Level ${level}`;
        generateSequence();
        playSequence();
    }

    function generateSequence() {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        sequence.push(randomColor);
    }

    function playSequence() {
        let i = 0;
        gameStarted = false; // Prevent clicking during sequence playback
        
        const intervalId = setInterval(() => {
            animateButton(sequence[i]);
            playSound(sequence[i]);
            i++;
            
            if (i >= sequence.length) {
                clearInterval(intervalId);
                setTimeout(() => {
                    gameStarted = true;
                }, 1000);
            }
        }, 1000);
    }

    function playSound(color) {
        const audio = new Audio(`sounds/${color}.mp3`);
        audio.play();
    }

    function animateButton(color) {
        const button = document.getElementById(color);
        button.classList.add('active');
        setTimeout(() => {
            button.classList.remove('active');
        }, 500);
    }

    function gameOver() {
        gameStarted = false;
        document.querySelector('#level-title').textContent = 'Game Over, Press Any Key to Restart';
        sequence = [];
        level = 0;
    }

    // Fix: Add start button functionality
    document.querySelector('.start-btn').addEventListener('click', () => {
        if (!gameStarted) {
            gameStarted = true;
            nextLevel();
        }
    });
}

// Fix: Initialize the game when the script loads
document.addEventListener('DOMContentLoaded', () => {
    startGame();
});