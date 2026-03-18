// ===== DOM =====
const xbtn = document.querySelector(".xbtn");
const obtn = document.querySelector(".obtn");
const restartbtn = document.querySelector(".restart");
const result = document.querySelector(".result");
const gridItems = document.querySelectorAll(".grid-item");

// ===== STATE =====
let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = false;
let isBoardLocked = false;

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
  for (let combo of checkArr) {
    const [a, b, c] = combo;
    if (board[a] && board[a] == board[b] && board[a] == board[c]) {
      return board[a];
    }
  }
  if (!board.includes("")) {
    return "Draw";
  }
  return null;
}
//rewrite checkwin not use board

function render() {
  gridItems.forEach((item, index) => {
    item.textContent = board[index];
    if (board[index] == "X") {
      item.style.color = "black";
    } else {
      item.style.color = "white";
    }
  });
}

function endGame(winner) {
  if (winner === "draw") {
    result.textContent = "Draw!";
    console.log("content of result is:", result.textContent);
  } else {
    result.textContent = `${winner} win!`;
    console.log("content of result is:", result.textContent);
  }

  gameActive = false;
  isBoardLocked = true;
}
// if(check)
function handleClick(index) {
  if (!gameActive) return;
  if (isBoardLocked) return;
  if (board[index] !== "") return;
  //if result!=""
  board[index] = currentPlayer;
  render();

  const winner = checkWin();
  if (winner) {
    endGame(winner);
    return;
  }

  // Lock board while computer thinking
  isBoardLocked = true;
  currentPlayer = "O";

  setTimeout(computerMove, 600);
}
// curplayer = O

function computerMove() {
  if (!gameActive) return;

  const emptyIndexes = board
    .map((val, index) => (val === "" ? index : null))
    .filter((val) => val !== null);

  if (emptyIndexes.length === 0) return;

  const randomIndex =
    emptyIndexes[Math.floor(Math.random() * emptyIndexes.length)];

  board[randomIndex] = "O";
  render();

  const winner = checkWin(board);
  if (winner) {
    endGame(winner);
    return;
  }

  currentPlayer = "X";
  isBoardLocked = false; // Unlock board
}

// ===== EVENTS (attach once) =====
gridItems.forEach((item, index) => {
  item.addEventListener("click", () => handleClick(index));
});
xbtn.addEventListener("click", () => {
  obtn.disabled = true;
  xbtn.classList.add("changeColor");
  gameActive = true;
  currentPlayer = "X";
});

obtn.addEventListener("click", () => {
  xbtn.disabled = true;
  obtn.classList.add("changeColor");
  gameActive = true;
  currentPlayer = "X";

  // Computer goes first
  isBoardLocked = true;
  setTimeout(computerMove, 600);
});

restartbtn.addEventListener("click", () => {
  board = Array(9).fill("");
  render();
  result.textContent = "";
  gameActive = false;
  currentPlayer = "X";
  isBoardLocked = false;

  xbtn.disabled = false;
  obtn.disabled = false;
  xbtn.classList.remove("changeColor");
  obtn.classList.remove("changeColor");
});
