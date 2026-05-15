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

