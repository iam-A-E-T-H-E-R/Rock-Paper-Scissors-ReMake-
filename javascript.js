function getComputerChoice() {
  const computerChoice = Math.floor(Math.random() * 3);

  if (computerChoice === 0) {
    return "rock";
  }
  else if (computerChoice === 1) {
    return "paper";
  }
  else {
    return "scissors";
  }
}

function getHumanChoice() {
  const choice = prompt("Type your choice (rock, paper, or scissors):");
  if (!choice) {
    return null;
  }

  return choice.trim().toLowerCase();
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playRound(humanSelection, computerSelection) {
  if (humanSelection === computerSelection) {
    console.log(`The tie! ${humanSelection} has the same pick ${computerSelection}. Your score:${humanScore} and Computer score:${computerScore}`);
    return;
  }
  else if (humanSelection === "scissors" && computerSelection === "paper") {
    console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score:${humanScore} and Computer score:${computerScore}`);
    return ++humanScore;
  }
  else if (humanSelection === "rock" && computerSelection === "scissors") {
    console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score:${humanScore} and Computer score:${computerScore}`);
    return ++humanScore;
  }
  else if (humanSelection === "paper" && computerSelection === "rock") {
    console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score:${humanScore} and Computer score:${computerScore}`);
    return ++humanScore;
  }
  else {
    console.log(`You lose! ${computerSelection} beats ${humanSelection}. Your score:${humanScore} and Computer score:${computerScore}`);
    return ++computerScore;
  }
}
function playGame() {

  let humanScore = 0;
  let computerScore = 0;

  playRound()

  for (let i = 0; i <= 5; i++) {

  }
}
