function guessingGame(difficulty) {
    let attempts = 0;
    let maxAttempts;
    let randomNumber;
    let range;

    // Set difficulty based parameters
    switch(difficulty) {
        case "easy":
            range = 10;
            maxAttempts = 5;
        break;

        case "medium":
            range = 100;
            maxAttempts = 7;
        break;

        case "hard":
            range = 1000;
            maxAttempts = 10;
        break;

        default:
            alert("❌ Invalid difficulty level. Choose 'Easy', 'Medium', 'Hard'");
            return; //  Exit function if invalid difficulty
    }

    // Generating the random number
    randomNumber = Math.floor(Math.random() * range) + 1;
    console.log(randomNumber); // Debugging: shows the secret number

    // Get user input and check guess
    while (attempts < maxAttempts) {
        let guessNumber = parseInt(prompt(`🫡 Guess a number between 1 and ${range} [Inclusive]. You have ${maxAttempts - attempts} attempts left.`));
        attempts++;

        if (guessNumber === randomNumber) {
            alert(`🎊 Congratulations! You guessed the number in ${attempts} attempt(s)!`);
            return; // 🎯 Exit after winning
        } 
        else if (guessNumber < randomNumber) {
            alert("🥹 Too low, Try again!");
        } 
        else {
            alert("🥹 Too high, Try again!");
        }
    }

    // If out of attempts
    alert(`❌ Sorry! You ran out of attempts. The number was ${randomNumber}`);
}

// 🔄 Game loop with replay option
function startGame() {
    let playAgain = true;

    while (playAgain) {
        let difficulty = prompt("😎 Choose a difficulty level (Easy, Medium, Hard)").toLowerCase();
        guessingGame(difficulty);

        // Ask to play again
        let again = prompt("🔁 Do you want to play again? (yes/no)").toLowerCase();
        if (again !== "yes" && again !== "y") {
            playAgain = false;
            alert("👋 Thanks for playing! Goodbye!");
        }
    }
}

// Start the game
startGame();
