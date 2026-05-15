function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function getComputerChoice() {
  const randomNumber = random(1, 3)
  switch(randomNumber) {
    case 1:
      return 'rock'
    case 2:
      return 'paper'
    case 3:
      return 'scissors'
  }
}

function getHumanChoice() {
  // assuming the choice is valid, as stated in the assignment
  return prompt("Rock, paper, or scissors?").toLowerCase()
}

let humanScore = 0
let computerScore = 0

// Oh my god...
function playRound(humanChoice, computerChoice) {
  switch(humanChoice) {
    case 'rock':
      switch(computerChoice) {
        case 'rock':
          console.log('Tie!')
          break
        case 'paper':
          console.log('Paper beats rock. You lost the round.')
          computerScore++
          break
        case 'scissors':
          console.log('Rock beats scissors. You won the round.')
          humanScore++
          break
      }
      break
    case 'paper':
      switch(computerChoice) {
        case 'rock':
          console.log('Paper beats rock. You won the round.')
          humanScore++
          break
        case 'paper':
          console.log('Tie!')
          break
        case 'scissors':
          console.log('Scissors beat paper. You lost the round.')
          computerScore++
          break
      }
      break
    case 'scissors':
      switch(computerChoice) {
        case 'rock':
          console.log('Rock beats scissors. You lost the round.')
          computerScore++
          break
        case 'paper':
          console.log('Scissors beat paper. You won the round.')
          humanScore++
          break
        case 'scissors':
          console.log('Tie!')
          break
      }
      break
  }
}
