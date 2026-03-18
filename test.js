// ===== DOM =====
const xbtn = document.querySelector(".xbtn");
const obtn = document.querySelector(".obtn");
const restartbtn = document.querySelector(".restart");
const result = document.querySelector(".result");
const gridItems = document.querySelectorAll(".grid-item");

// ===== STATE =====
let board = Array(9).fill("");
// let currentPlayer = "X";
let gameActive;
let isBoardLocked;

const checkArr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// ===== LOGIC =====
function checkWin() {
  for (combo of checkArr) {
    let [a, b, c] = combo;
    if (board[a] && board[a] == board[b] && board[a] == board[c]) {
      console.log("win", board[a]);
      return board[a];
    }
  }
  if (!board.includes("")) {
    // console.log("draw", board[a]);

    return "Draw";
  }
}
//rewrite checkwin not use board

function render() {
  gridItems.forEach((item, index) => {
    item.textContent = board[index];
    if (board[index] == "X") {
      item.style.color = "black";
    }
    if (board[index] == "O") {
      item.style.color = "white";
    }
  });
}

function endGame(winner) {
  if (winner == "Draw") {
    result.textContent = "Draw";
  } else {
    result.textContent = `${winner} wins!`;
  }
  gameActive = false;
  isBoardLocked = true;
}
// if(check)
function handleClick(index) {
  if (!gameActive) return;
  if (isBoardLocked) return;
  if (board[index]) return;
  board[index] = "X";
  render();
  isBoardLocked = true;
  let winner = checkWin();
  if (winner) {
    endGame(winner);
  }
  setTimeout(computerMove, 600);
}
// curplayer = O

function computerMove() {
  if (!gameActive) return;
  let newArr = [];
  board.forEach((item, index) => {
    if (item == "") {
      newArr.push(index);
    }
  });
  // console.log(board);
  const randIndex = Math.floor(Math.random() * newArr.length);
  // console.log(randIndex);

  const randNum = newArr[randIndex];
  // console.log(randNum);

  board[randNum] = "O";
  render();
  let winner = checkWin();
  if (winner) {
    endGame(winner);
  }
  isBoardLocked = false;
}

// ===== EVENTS (attach once) =====
gridItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    handleClick(index);
  });
});
xbtn.addEventListener("click", () => {
  xbtn.classList.add("changeColor");
  obtn.disabled = true;
  isBoardLocked = false;

  gameActive = true;
});

obtn.addEventListener("click", () => {
  obtn.classList.add("changeColor");
  xbtn.disabled = true;
  gameActive = true;
  isBoardLocked = true;
  computerMove();
});

restartbtn.addEventListener("click", () => {
  xbtn.classList.remove("changeColor");
  obtn.classList.remove("changeColor");
  obtn.disabled = false;
  xbtn.disabled = false;
  result.textContent = "";
  board.fill("");
  render();
  isBoardLocked = true;
});
