let secretNumber;
let attempts;
let gameActive;
let score;
const themes = {
    dark: {
        primaryColor: '#6c5ce7',
        secondaryColor: '#a29bfe',
        backgroundColor: '#0f0f23',
        cardColor: '#1a1a2e',
        textColor: '#ffffff',
        accentColor: '#00cec9'
    },
    light: {
        primaryColor: '#0984e3',
        secondaryColor: '#74b9ff',
        backgroundColor: '#f5f5f5',
        cardColor: '#ffffff',
        textColor: '#333333',
        accentColor: '#00b894'
    },
    purple: {
        primaryColor: '#a29bfe',
        secondaryColor: '#d6a2e8',
        backgroundColor: '#2d3436',
        cardColor: '#3d3d5c',
        textColor: '#ffffff',
        accentColor: '#fd79a8'
    },
    cyber: {
        primaryColor: '#00cec9',
        secondaryColor: '#81ecec',
        backgroundColor: '#1a1a2e',
        cardColor: '#16213e',
        textColor: '#ffffff',
        accentColor: '#e84393'
    },
    sunset: {
        primaryColor: '#ff7675',
        secondaryColor: '#fd79a8',
        backgroundColor: '#2d3436',
        cardColor: '#444444',
        textColor: '#ffffff',
        accentColor: '#fdcb6e'
    }
};

const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const attemptsDisplay = document.getElementById('attempts');
const scoreDisplay = document.getElementById('score');
const hintText = document.getElementById('hintText');
const resultText = document.getElementById('resultText');
const historyList = document.getElementById('historyList');
const themeButtons = document.querySelectorAll('.theme-btn');
const particlesContainer = document.getElementById('particles');


function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    gameActive = true;
    score = 100;
    
    updateDisplay();
    clearHistory();
    setHint("I'm thinking of a number between 1 and 100. Make your first guess!");
    setResult("Ready to play! Enter your first guess.", "neutral");
    
   
    guessInput.value = '';
    guessInput.focus();
    
    
}


function updateDisplay() {
    attemptsDisplay.textContent = attempts;
    scoreDisplay.textContent = score > 0 ? score : 0;
}


function setHint(text) {
    hintText.textContent = text;
}

function setResult(text, type = "neutral") {
    resultText.innerHTML = '';
    
    let icon = '';
    let colorClass = '';
    
    switch(type) {
        case "success":
            icon = '<i class="fas fa-trophy"></i>';
            colorClass = 'success';
            break;
        case "error":
            icon = '<i class="fas fa-times-circle"></i>';
            colorClass = 'error';
            break;
        case "warning":
            icon = '<i class="fas fa-exclamation-triangle"></i>';
            colorClass = 'warning';
            break;
        default:
            icon = '<i class="fas fa-gamepad"></i>';
    }
    
    resultText.innerHTML = `${icon} ${text}`;
    resultText.className = `result-text ${colorClass}`;
    
    if (type === "success") {
        resultText.classList.add('celebrate');
        setTimeout(() => {
            resultText.classList.remove('celebrate');
        }, 1500);
    }
}

function addToHistory(guess, type) {
    const historyItem = document.createElement('div');
    historyItem.className = `history-item ${type}`;
    
    let icon = '';
    if (type === 'correct') {
        icon = '<i class="fas fa-check"></i>';
    } else if (type === 'high') {
        icon = '<i class="fas fa-arrow-up"></i>';
    } else if (type === 'low') {
        icon = '<i class="fas fa-arrow-down"></i>';
    }
    
    historyItem.innerHTML = `${icon} ${guess}`;
    historyList.prepend(historyItem);
    
    if (historyList.children.length > 8) {
        historyList.removeChild(historyList.lastChild);
    }
}

function clearHistory() {
    historyList.innerHTML = '';
}

function checkGuess() {
    if (!gameActive) return;
    
    const userGuess = parseInt(guessInput.value);
    
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        setResult("Please enter a valid number between 1 and 100!", "error");
        guessInput.value = '';
        guessInput.focus();
        return;
    }
    
    attempts++;
    score = 100 - attempts;
    
    updateDisplay();
    
    if (userGuess === secretNumber) {
        gameActive = false;
        setResult(`🎉 Amazing! You found the number ${secretNumber} in ${attempts} attempts!`, "success");
        setHint(`Your final score is ${score > 0 ? score : 0}. Click "New Game" to play again!`);
        addToHistory(userGuess, 'correct');
        createParticles(30);
    } else {
        const difference = Math.abs(secretNumber - userGuess);
        let hint = '';
        let resultType = '';
        
        if (userGuess > secretNumber) {
            hint = "Too high! Try a lower number.";
            resultType = "warning";
            addToHistory(userGuess, 'high');
        } else {
            hint = "Too low! Try a higher number.";
            resultType = "warning";
            addToHistory(userGuess, 'low');
        }
        
        if (difference > 30) {
            hint += " You're very far from the number.";
        } else if (difference > 15) {
            hint += " You're getting warmer.";
        } else if (difference > 5) {
            hint += " You're getting hot!";
        } else {
            hint += " You're burning up! Very close!";
        }
        
        setResult(hint, resultType);
        setHint(`Last guess: ${userGuess}. ${userGuess > secretNumber ? 'Go lower!' : 'Go higher!'}`);
    }
    
    guessInput.value = '';
    guessInput.focus();
}

function createParticles(count) {
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 10 + 5;
        const color = `hsl(${Math.random() * 360}, 70%, 60%)`;
        const left = Math.random() * 100;
        const animationDuration = Math.random() * 3 + 2;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.left = `${left}%`;
        particle.style.top = '100%';
        particle.style.animation = `fall ${animationDuration}s linear forwards`;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fall {
                0% { top: 100%; opacity: 1; }
                100% { top: -20px; opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
            style.remove();
        }, animationDuration * 1000);
    }
}

// Set theme
function setTheme(themeName) {
    const theme = themes[themeName];
    
    document.documentElement.style.setProperty('--primary-color', theme.primaryColor);
    document.documentElement.style.setProperty('--secondary-color', theme.secondaryColor);
    document.documentElement.style.setProperty('--background-color', theme.backgroundColor);
    document.documentElement.style.setProperty('--card-color', theme.cardColor);
    document.documentElement.style.setProperty('--text-color', theme.textColor);
    document.documentElement.style.setProperty('--accent-color', theme.accentColor);
    
    themeButtons.forEach(btn => {
        if (btn.getAttribute('data-theme') === themeName) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    localStorage.setItem('numberGuessTheme', themeName);
}

submitBtn.addEventListener('click', checkGuess);

resetBtn.addEventListener('click', () => {
    initGame();
    setResult("New game started! Good luck!", "neutral");
});

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        setTheme(theme);
    });
});

window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('numberGuessTheme') || 'dark';
    setTheme(savedTheme);
    
    initGame();
    
    createBackgroundParticles();
});

function createBackgroundParticles() {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 5 + 2;
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const opacity = Math.random() * 0.3 + 0.1;
        const duration = Math.random() * 20 + 10;
        
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.top = `${top}%`;
        particle.style.opacity = opacity;
        particle.style.animation = `float ${duration}s infinite ease-in-out`;
        
        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0) translateX(0); }
                25% { transform: translateY(-20px) translateX(10px); }
                50% { transform: translateY(-10px) translateX(20px); }
                75% { transform: translateY(-30px) translateX(-10px); }
            }
        `;
        document.head.appendChild(style);
        
        particlesContainer.appendChild(particle);
    }
}