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

function playGame() {

  let humanScore = 0;
  let computerScore = 0;

  function playRound(humanSelection, computerSelection) {
    if (humanSelection === computerSelection) {
      console.log(`The tie! Both have the same pick "${humanSelection}". Your score: ${humanScore} and Computer score: ${computerScore}`);
    }
    else if (humanSelection === "scissors" && computerSelection === "paper") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score: ${humanScore} and Computer score: ${computerScore}`);
    }
    else if (humanSelection === "rock" && computerSelection === "scissors") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score: ${humanScore} and Computer score: ${computerScore}`);
    }
    else if (humanSelection === "paper" && computerSelection === "rock") {
      ++humanScore;
      console.log(`You win! ${humanSelection} beats ${computerSelection}. Your score: ${humanScore} and Computer score: ${computerScore}`);
    }
    else {
      ++computerScore;
      console.log(`You lose! ${computerSelection} beats ${humanSelection}. Your score: ${humanScore} and Computer score: ${computerScore}`);
    }
  }

  while (computerScore < 5 && humanScore < 5) {
    const humanChoice = getHumanChoice();
    if(humanChoice === null){
      break;
    }
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
  }
}
playGame()
