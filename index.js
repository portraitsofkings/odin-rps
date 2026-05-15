function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getComputerChoice() {
  const randomNumber = random(1, 3)
  switch(randomNumber) {
    case 1:
      return "rock"
    case 2:
      return "paper"
    case 3:
      return "scissors"
  }
}

function getHumanChoice() {
  // assuming the choice is valid, as stated in the assignment
  return prompt("Rock, paper, or scissors?").toLowerCase()
}

function capitalize(string) {
  const firstChar = string.slice(0, 1).toUpperCase()
  return firstChar + string.slice(1)
}

/**
  * @param {string} choiceA
  * @param {string} choiceB
  * @returns {number} 0: Tie or bad arguments, 1: choiceA wins, 2: choiceB wins
  */
function getWinner(choiceA, choiceB) {
  if (choiceA === choiceB) {
    return 0
  }

  switch(choiceA) {
    case "rock":
      return choiceB === "scissors" ? 1 : 2
    case "paper":
      return choiceB === "rock" ? 1 : 2
    case "scissors":
      return choiceB === "paper" ? 1 : 2
    default:
      return 0
  }
}

function playGame() {
  let humanScore = 0
  let computerScore = 0

  function playRound(humanChoice, computerChoice) {
    switch(getWinner(humanChoice, computerChoice)) {
      case 0: {
        console.log("Tie.")
        break
      }
      case 1: {
        const message = `${humanChoice} beats ${computerChoice}. You won the round.`
        console.log(capitalize(message))
        humanScore++
        break
      }
      case 2: {
        const message = `${computerChoice} beats ${humanChoice}. You lost the round.`
        console.log(capitalize(message))
        computerScore++
        break
      }
    }
  }

  for (i = 1; i <= 5; i++) {
    playRound(getHumanChoice(), getComputerChoice())
  }

  const finalScore = `You: ${humanScore}, Computer: ${computerScore}`
  if (humanScore > computerScore) {
    alert(`You won! Final score: ${finalScore}`)
  } else if (computerScore > humanScore) {
    alert(`You lost. Final score: ${finalScore}`)
  } else {
    alert(`Tie. Final score: ${finalScore}`)
  }
  console.log(finalScore)
}
