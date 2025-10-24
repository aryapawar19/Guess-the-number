// Elements
const difficultyEl = document.getElementById('difficulty');
const startBtn = document.getElementById('startBtn');
const rangeText = document.getElementById('rangeText');
const status = document.getElementById('status');
const guessInput = document.getElementById('guessInput');
const checkBtn = document.getElementById('checkBtn');
const hint = document.getElementById('hint');
const attemptsEl = document.getElementById('attempts');
const historyList = document.getElementById('historyList');

let secretNumber = null;
let maxRange = 50;
let attemptsLeft = 7;
let history = [];
let gameActive = false;

const configs = {
  easy: { max: 20, attempts: 10 },
  medium: { max: 50, attempts: 7 },
  hard: { max: 100, attempts: 5 }
};

function startGame() {
  const diff = difficultyEl.value;
  maxRange = configs[diff].max;
  attemptsLeft = configs[diff].attempts;
  secretNumber = Math.floor(Math.random() * maxRange) + 1;
  history = [];
  gameActive = true;
  guessInput.value = '';
  guessInput.min = 1;
  guessInput.max = maxRange;
  rangeText.textContent = `Range: 1 - ${maxRange}`;
  status.textContent = `Game started! Good luck — you have ${attemptsLeft} attempts.`;
  hint.textContent = '';
  attemptsEl.textContent = `Attempts left: ${attemptsLeft}`;
  historyList.textContent = 'None';
  guessInput.classList.remove('disabled');
  checkBtn.classList.remove('disabled');
  guessInput.focus();
  console.log('Secret number (for testing):', secretNumber); // remove in production
}

function endGame(won) {
  gameActive = false;
  guessInput.classList.add('disabled');
  checkBtn.classList.add('disabled');
  if (won) {
    status.innerHTML = `🎉 <span class="success">Correct!</span> The number was ${secretNumber}.`;
  } else {
    status.innerHTML = `💀 <span class="fail">Game Over.</span> The number was ${secretNumber}.`;
  }
}

function handleGuess() {
  if (!gameActive) {
    status.textContent = 'Click Start to begin a new game.';
    return;
  }
  const raw = guessInput.value;
  if (raw === '') {
    status.textContent = 'Please enter a number.';
    return;
  }
  const guess = Number(raw);
  if (!Number.isInteger(guess) || guess < 1 || guess > maxRange) {
    status.textContent = `Enter an integer between 1 and ${maxRange}.`;
    return;
  }

  // record
  history.push(guess);
  historyList.textContent = history.join(', ');

  if (guess === secretNumber) {
    endGame(true);
    return;
  }

  attemptsLeft -= 1;
  attemptsEl.textContent = `Attempts left: ${attemptsLeft}`;

  // Hint logic
  const diff = Math.abs(secretNumber - guess);
  let quality = '';
  if (diff <= Math.max(1, Math.round(maxRange * 0.05))) quality = "🔥 You're very close!";
  else if (diff <= Math.max(2, Math.round(maxRange * 0.12))) quality = "🙂 Quite close.";
  else quality = "🔎 Not close yet.";

  if (guess < secretNumber) {
    hint.textContent = `Too low. ${quality}`;
  } else {
    hint.textContent = `Too high. ${quality}`;
  }

  if (attemptsLeft <= 0) {
    endGame(false);
  } else {
    status.textContent = `Keep trying — ${attemptsLeft} attempts left.`;
  }
  guessInput.value = '';
  guessInput.focus();
}

// Event listeners
startBtn.addEventListener('click', startGame);
checkBtn.addEventListener('click', handleGuess);

// Allow Enter key to submit
guessInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleGuess();
});

// Initialize UI
rangeText.textContent = 'Range: 1 - 50';
attemptsEl.textContent = 'Attempts left: -';
status.textContent = 'Click Start to begin!';
