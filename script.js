console.log("Welcome to Tic Tac Toe");

// =========================
// AUDIO
// =========================

let music = new Audio("music.mp3");
let audioturn = new Audio("ting.mp3");
let gameover = new Audio("gameover.mp3");

// =========================
// VARIABLES
// =========================

let turn = "X";
let isgameover = false;

// =========================
// CHANGE TURN
// =========================

const changeTurn = () => {
  return turn === "X" ? "O" : "X";
};

// =========================
// CHECK WIN
// =========================

const checkWin = () => {
  let boxtext = document.getElementsByClassName("boxtext");

  // [box1, box2, box3, translateX, translateY, rotate]

  let wins = [
    // Rows
    [0, 1, 2, 0, 5, 0],
    [3, 4, 5, 0, 15, 0],
    [6, 7, 8, 0, 25, 0],

    // Columns
    [0, 3, 6, -10, 15, 90],
    [1, 4, 7, 0, 15, 90],
    [2, 5, 8, 10, 15, 90],

    // Diagonals
    [0, 4, 8, 0, 15, 45],
    [2, 4, 6, 0, 15, -45],
  ];

  wins.forEach((e) => {
    if (
      boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
      boxtext[e[1]].innerText === boxtext[e[2]].innerText &&
      boxtext[e[0]].innerText !== ""
    ) {
      // Show Winner
      document.getElementsByClassName("info")[0].innerText =
        boxtext[e[0]].innerText + " Won";

      isgameover = true;

      // Show Winner GIF
      document
        .querySelector(".imgbox")
        .getElementsByTagName("img")[0].style.width = "156px";

      // Play Game Over Sound
      gameover.play();

      // Show Winning Line
      let line = document.querySelector(".line");

      line.style.width = "30vw";

      line.style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`;
    }
  });
};

// =========================
// GAME LOGIC
// =========================

let boxes = document.getElementsByClassName("box");

Array.from(boxes).forEach((element) => {
  let boxtext = element.querySelector(".boxtext");

  element.addEventListener("click", () => {
    // Only allow move if box is empty
    // and game is not over

    if (boxtext.innerText === "" && !isgameover) {
      // Put X or O
      boxtext.innerText = turn;

      // Play turn sound
      audioturn.play();

      // Check winner
      checkWin();

      // Change turn only if game is not over
      if (!isgameover) {
        turn = changeTurn();

        document.getElementsByClassName("info")[0].innerText =
          "Turn For " + turn;
      }
    }
  });
});

// =========================
// RESET BUTTON
// =========================

let reset = document.getElementById("reset");

reset.addEventListener("click", () => {
  let boxtexts = document.querySelectorAll(".boxtext");

  // Clear all boxes
  Array.from(boxtexts).forEach((element) => {
    element.innerText = "";
  });

  // Reset variables
  turn = "X";

  isgameover = false;

  // Reset information
  document.getElementsByClassName("info")[0].innerText = "Turn For " + turn;

  // Hide Winner GIF
  document.querySelector(".imgbox").getElementsByTagName("img")[0].style.width =
    "0px";

  // Hide Winning Line
  let line = document.querySelector(".line");

  line.style.width = "0";

  // Stop game over sound
  gameover.pause();

  gameover.currentTime = 0;
});
