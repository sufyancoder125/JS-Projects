let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerHTML = "Game was Draw! Play again.";
  msg.style.backgroundColor = "#081b31";
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else if (userChoice === "scissors") {
      userWin = compChoice === "rock" ? false : true;
    }

    if (userWin) {
      msg.innerHTML = `You Win! ${userChoice} beats ${compChoice}`;
      msg.style.backgroundColor = "green";
      userScore++;
      userScorePara.innerText = userScore;
    } else {
      msg.innerHTML = `You Lose! ${compChoice} beats ${userChoice}`;
      msg.style.backgroundColor = "red";
      compScore++;
      compScorePara.innerText = compScore;
    }
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
