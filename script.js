// Get references to all the HTML elements
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

const playerChoiceDisplay = document.getElementById('player-choice-display');
const computerChoiceDisplay = document.getElementById('computer-choice-display');
const currentStatusMessage = document.getElementById('current-status-message');

// Pop-up elements
const popupOverlay = document.getElementById('popup-overlay');
const popupMessage = document.getElementById('popup-message');
const playAgainBtn = document.getElementById('play-again-btn');

const choices = ['rock', 'paper', 'scissors'];

// Add event listeners to the choice buttons
rockBtn.addEventListener('click', () => makeChoice('rock'));
paperBtn.addEventListener('click', () => makeChoice('paper'));
scissorsBtn.addEventListener('click', () => makeChoice('scissors'));

// Add event listener for the "Play Again?" button
playAgainBtn.addEventListener('click', resetGame);

function makeChoice(playerChoice) {
    // 1. Get computer's choice
    const computerChoice = getComputerChoice();
    
    // 2. Determine the winner
    const winner = getWinner(playerChoice, computerChoice);
    
    // 3. Update the main game display (optional, as popup handles main feedback)
    playerChoiceDisplay.textContent = playerChoice;
    computerChoiceDisplay.textContent = computerChoice;
    currentStatusMessage.textContent = "Processing..."; // Give a brief message before popup
    currentStatusMessage.className = ''; // Clear previous classes

    // 4. Show the pop-up with results
    showPopup(winner);
}

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function getWinner(player, computer) {
    if (player === computer) {
        return 'tie';
    }

    if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        return 'player';
    } else {
        return 'computer';
    }
}

function showPopup(winner) {
    // Clear previous classes from popup message
    popupMessage.classList.remove('win-text', 'lose-text', 'tie-text');

    if (winner === 'player') {
        popupMessage.textContent = 'YOU WIN!';
        popupMessage.classList.add('win-text');
    } else if (winner === 'computer') {
        popupMessage.textContent = 'YOU LOSE!';
        popupMessage.classList.add('lose-text');
    } else { // tie
        popupMessage.textContent = "IT'S A TIE!";
        popupMessage.classList.add('tie-text');
    }

    // Make the popup visible
    popupOverlay.classList.remove('hidden');
}

function resetGame() {
    // Hide the pop-up
    popupOverlay.classList.add('hidden');

    // Reset displays
    playerChoiceDisplay.textContent = '';
    computerChoiceDisplay.textContent = '';
    currentStatusMessage.textContent = 'Make your choice!';
    currentStatusMessage.className = ''; // Clear any previous color classes
}

// Initial state: hide popup
popupOverlay.classList.add('hidden');