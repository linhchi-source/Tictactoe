const xbtn = document.querySelector(".xbtn");
const obtn = document.querySelector(".obtn");
const restartbtn = document.querySelector(".restart");
const result = document.querySelector(".result");
const gridItems = document.querySelectorAll(".grid-item");
const lines = document.querySelectorAll(".line");
const arr = new Array(9);
// console.log(lines[0]);
// State đang dựa nhiều vào DOM (textContent) thay vì model data riêng.

// Có chỗ logic lặp (result.textContent !== "" check nhiều nơi).

// clickItem() có thể bị gắn event listener nhiều lần nếu gọi lại.

// Bot đang random, chưa có strategy.
// Logic có bug/lỗi lặp:
// Listener clickItem() add nhiều lần (mỗi click X/O → add listener mới → O random nhiều lần, game lag).
// checkWin() gọi sai chỗ (chỉ check sau X, không check sau O đầy đủ; count sai logic).
// unclickable-text add/remove lộn xộn → cell vẫn click được đôi khi.
// Restart chưa clean hoàn toàn (listener cũ vẫn còn).

// Code chưa clean: Global variables nhiều, hàm lồng nhau, lặp code (forEach gridItems nhiều lần), không dùng state (board array thay vì đọc textContent liên tục).
let checkArr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function checkWin() {
  let count = 0;

  //comp fill Y
  gridItems.forEach((item) => {
    //count item with no content
    if (item.textContent == "") {
      //random 1 , fill Y
      count++;
    }
  });
  if (count <= 4) {
    // checkgriditmes if there are 3 in check => push to new arr. => check if all arr equal
    for (let i = 0; i < checkArr.length; i++) {
      if (
        gridItems[checkArr[i][0]].textContent !== "" &&
        gridItems[checkArr[i][0]].textContent ==
          gridItems[checkArr[i][1]].textContent &&
        gridItems[checkArr[i][1]].textContent ==
          gridItems[checkArr[i][2]].textContent
      ) {
        // console.log

        result.textContent = `${gridItems[checkArr[i][0]].textContent} win!`;

        break;
      }
    }
    if (count == 0) {
      if (result.textContent == "") {
        result.textContent = "Draw!";
      }
    }
    // }
  }
}
function clickItem() {
  for (let i = 0; i < gridItems.length; i++) {
    gridItems[i].addEventListener("click", () => {
      console.log(...gridItems[i].classList);
      if (result.textContent == "" && gridItems[i].textContent !== "") {
        return;
      } else if (result.textContent !== "") {
        return;
      }
      // console.log("hello")
      // console.log(gridItems[i])
      gridItems[i].textContent = "X";
      gridItems.forEach((item) => {
        item.classList.add("unclickable-text");
      });
      // const arrslot = new Array(len)
      checkWin();

      findranNumandfillO();
    });
  }
}
function findranNumandfillO() {
  if (result.textContent !== "") {
    return;
  }
  const newarr = []; // Creates an array with 5 empty slots
  let j = 0;
  gridItems.forEach((item, index) => {
    if (item.textContent == "") {
      //push all index with no content
      newarr.push(index);
    }
  });
  //rand a num
  let ranNum = Math.floor(Math.random() * newarr.length);
  function fillo() {
    // gridItems[newarr[ranNum]].class
    gridItems[newarr[ranNum]].textContent = "O";
    console.log("textcontent", gridItems[newarr[ranNum]].textContent);
    gridItems[newarr[ranNum]].style.color = "white";

    gridItems.forEach((item) => {
      item.classList.remove("unclickable-text");
    });

    checkWin();
  }
  let seto;
  if (newarr.length > 0) {
    //
    seto = setTimeout(fillo, 1000);
  }
}
function xbtn_func() {
  // console.log("add click", xbtn);
  obtn.disabled = true;
  xbtn.classList.add("changeColor");
  gridItems.forEach((item) => {
    item.classList.remove("unclickable-text");
    // console.log(...item.classList)
  });
  clickItem();
}

function obtn_func() {
  //random 1 box, then fill O
  xbtn.disabled = true;

  obtn.classList.add("changeColor");
  gridItems.forEach((item) => {
    item.classList.remove("unclickable-text");
    // console.log(...item.classList)
  });
  let ranNum1 = Math.floor(Math.random() * gridItems.length);
  gridItems[ranNum1].textContent = "O";
  gridItems[ranNum1].style.color = "white";
  clickItem();
}
xbtn.addEventListener("click", xbtn_func);
obtn.addEventListener("click", obtn_func);
restartbtn.addEventListener("click", () => {
  if (xbtn.disabled) {
    xbtn.disabled = false;
    obtn.classList.remove("changeColor");
  }
  if (obtn.disabled) {
    obtn.disabled = false;
    // xbtn.removeEventListener("click", xbtn_func)
    xbtn.classList.remove("changeColor");
    // xbtn.replaceWith(xbtn.cloneNode(true));
  }
  result.textContent = "";
  gridItems.forEach((item) => {
    if (item.textContent == "X" || item.textContent == "O") {
      //random 1 , fill Y
      //   count++;
      item.textContent = "";
    }
    item.classList.add("unclickable-text");
    console.log(...item.classList);
  });
});
