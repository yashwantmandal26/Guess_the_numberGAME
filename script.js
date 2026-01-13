const guessInput = document.getElementById('guessInput');
const checkButton = document.getElementById('checkButton');
const resetButton = document.getElementById('resetButton');
const message = document.getElementById('message');
const guessesMadeSpan = document.getElementById('guessesMade');
const guessesRemainingSpan = document.getElementById('guessesRemaining');

let randomNumber;
let guessesMade;
let guessesRemaining;
const maxGuesses = 10;

function initializeGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guessesMade = 0;
    guessesRemaining = maxGuesses;
    message.textContent = '';
    guessInput.value = '';
    guessInput.disabled = false;
    checkButton.disabled = false;
    guessesMadeSpan.textContent = guessesMade;
    guessesRemainingSpan.textContent = guessesRemaining;
    guessInput.focus();
}

function checkGuess() {
    const userGuess = parseInt(guessInput.value);

    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = 'Please enter a valid number between 1 and 100.';
        return;
    }

    guessesMade++;
    guessesRemaining--;
    guessesMadeSpan.textContent = guessesMade;
    guessesRemainingSpan.textContent = guessesRemaining;

    if (userGuess === randomNumber) {
        message.textContent = `Congratulations! You guessed the number ${randomNumber} in ${guessesMade} guesses!`;
        message.style.color = '#4CAF50';
        endGame();
    } else if (guessesRemaining === 0) {
        message.textContent = `Game Over! The number was ${randomNumber}.`;
        message.style.color = '#F44336';
        endGame();
    } else {
        const difference = Math.abs(userGuess - randomNumber);
        if (difference <= 5) {
            message.textContent = `Very close! Your guess is ${userGuess < randomNumber ? 'a little low' : 'a little high'}.`;
            message.style.color = '#FFC107';
        } else if (difference <= 15) {
            message.textContent = `Getting warmer! Your guess is ${userGuess < randomNumber ? 'low' : 'high'}.`;
            message.style.color = '#FF9800';
        } else {
            message.textContent = `Too ${userGuess < randomNumber ? 'low' : 'high'}! Try again.`;
            message.style.color = '#2196F3';
        }
    }

    guessInput.value = '';
    guessInput.focus();
}

function endGame() {
    guessInput.disabled = true;
    checkButton.disabled = true;
}

guessInput.addEventListener('input', (event) => {
    event.target.value = event.target.value.replace(/[^0-9]/g, ''); // Restrict to numbers only
});

guessInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkGuess();
    }
});
checkButton.addEventListener('click', checkGuess);
resetButton.addEventListener('click', initializeGame);

initializeGame();