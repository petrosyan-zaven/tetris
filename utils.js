function genBoard(x, y, arr) {
  for (let i = 0; i < y; i++) {
    arr.push([]);

    for (let j = 0; j < x; j++) {
      arr[i].push(0);
    }
  }
}
let arr = [];

for (let i = 0; i < 30; i++) {
  arr.push([]);

  for (let j = 0; j < 20; j++) {
    arr[i].push(0);
  }
}


const font = {
  G: ["111", "100", "101", "101", "111"],
  A: ["111", "101", "111", "101", "101"],
  M: ["101", "111", "111", "101", "101"],
  E: ["111", "100", "110", "100", "111"],
  O: ["111", "101", "101", "101", "111"],
  V: ["101", "101", "101", "101", "010"],
  R: ["110", "101", "110", "101", "101"],
};



function showNexElement() {
  if (!gameState.isRestart) {
    let element = elementsArr[nextElement];
    let x = 5;
    if (elementsArr[nextElement].type == "line") {
      x = 6;
    } else if (elementsArr[nextElement].type == "cub") {
      x = 4;
    }

    let y = 2;

    let nextElementDir = element.positions[element.type][0];
    let displayIndex =
      element.type === "super"
        ? gameSetings.sElIndex
        : isNextBlockElement
          ? gameSetings.blockElIndex
          : gameSetings.elIndex;

    clearBoard(nextElementBoard);

    for (let [dirX, dirY] of nextElementDir) {
      nextElementBoard[y + dirY][x + dirX] = displayIndex;
    }
  }
}

///

function clearBoard(arr) {
  for (let y = 0; y < arr.length; y++) {
    for (let x = 0; x < arr[y].length; x++) {
      arr[y][x] = 0;
    }
  }
}

//

// RENDER GAME
function renderGAme(board) {

  if (gameState.isEnd) {
    showEnd()
  }
  noStroke()
  for (let y = 0; y < gamePlayParams.mainMatrixHeight; y++) {
    for (let x = 0; x < gamePlayParams.mainMatrixWidth; x++) {

      if (board[y][x] == 1) {
        // fill("red");
        // stroke(0);

        textSize(35);
        fill("#54484887");
        text(
          "◾",
          x * gamePlayParams.mainMatrixCellSize +
          gamePlayParams.borderX / 2 - 10,
          y * gamePlayParams.mainMatrixCellSize +
          gamePlayParams.borderX / 2 +
          27,
        );
      } else if (board[y][x] == 2) {
        fill("blue")
        textSize(30);
        text ("🧊",x * gamePlayParams.mainMatrixCellSize +
          gamePlayParams.borderX / 2 - 10,
          y * gamePlayParams.mainMatrixCellSize +
          gamePlayParams.borderX / 2 +
          27, )
      } else if (board[y][x] == 3) {
        fill("red");
      } else {
        fill("#acacac");
      }

      rect(
        x * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        y * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        gamePlayParams.mainMatrixCellSize,
        gamePlayParams.mainMatrixCellSize,
      );
    }
  }

  // BOARD GRID
  if (!gameState.isEnd) {
    noFill();
    stroke(0);
  } else {
    noFill();
    noStroke()
  }

  for (let y = 0; y < gamePlayParams.mainMatrixHeight; y += 2) {
    for (let x = 0; x < gamePlayParams.mainMatrixWidth; x += 2) {
      rect(
        x * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        y * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        gamePlayParams.mainMatrixCellSize * 2,
        gamePlayParams.mainMatrixCellSize * 2,
      );
    }
  }

  for (let y = 0; y < gamePlayParams.secondMatrixWidth; y++) {
    for (let x = 0; x < gamePlayParams.secondMatrixHeight; x++) {
      noStroke();


      if (nextElementBoard[y][x] == 1) {
        fill("brown");
      } else if (nextElementBoard[y][x] == 2) {
        fill("iceblue");
      } else if (nextElementBoard[y][x] == 3) {
        fill("red");
      } else {
        fill("#acacac");
      }

      rect(
        gamePlayParams.mainMatrixCellSize * board[0].length +
        gamePlayParams.borderX +
        x * gamePlayParams.secondMatrixCellSize,
        y * gamePlayParams.secondMatrixCellSize + gamePlayParams.borderX / 2,
        gamePlayParams.secondMatrixCellSize,
      );
    }
  }

  fill("#fff");
  textSize(30);
  text(
    "score",
    gamePlayParams.mainMatrixCellSize * board[0].length +
    gamePlayParams.borderX / 2 +
    120,
    gamePlayParams.secondMatrixCellSize * gamePlayParams.secondMatrixHeight +
    gamePlayParams.borderX,
  )

  text(
    "current    /       \n" + scoreValue,
    gamePlayParams.mainMatrixCellSize * board[0].length +
    gamePlayParams.borderX / 2 +
    30,
    gamePlayParams.secondMatrixCellSize * gamePlayParams.secondMatrixHeight +
    gamePlayParams.borderX + 60,
  );
  text(
    "top \n" + topScore,
    gamePlayParams.mainMatrixCellSize * board[0].length +
    gamePlayParams.borderX / 2 +
    220,
    gamePlayParams.secondMatrixCellSize * gamePlayParams.secondMatrixHeight +
    gamePlayParams.borderX + 60,
  );
}

function addScore() {
  scoreValue++;
}

// CREATE ELEMENTS
function crateElements() {
  for (let i in elemTypes) {
    let element = new Element(
      gameSetings.startX,
      gameSetings.startY,
      elemTypes[i],
      gameSetings.elIndex,
    );
    elementsArr.push(element);
  }
}


//
function saveScore(score) {
  if (score > topScore) {
    topScore = score;
    localStorage.setItem("topScore", topScore);
  }
}

function getTopScore() {
  let topScore = localStorage.getItem("topScore");
  return topScore;
}

//
function showEnd() {

  clearBoard(board)
  function textToPoints(text, offsetX, offsetY) {
    const points = [];
    [...text].forEach((ch, i) => {
      font[ch].forEach((row, y) => {
        [...row].forEach((bit, x) => {
          if (bit === "1") points.push([offsetX + i * 4 + x, offsetY + y]);
        });
      });
    });
    return points;
  }

  const textWidth = 4 * 4 - 1;
  const textHeight = 5 + 2 + 5;

  const startX = Math.floor((board[0].length - textWidth) / 2);
  const startY = Math.floor((board.length - textHeight) / 2);

  const gameOver = [
    ...textToPoints("GAME", startX, startY),
    ...textToPoints("OVER", startX, startY + 7),
  ];
  gameOver.forEach(([x, y]) => {
    board[y][x] = 1;
  });

}


//

function removeLine(board) {
  if (animationControl.animationState !== "idle") return;

  removedLines = [];

  for (let y = board.length - 1; y >= 1; y -= 2) {
    let count = 0;

    for (let x = 0; x < board[y].length; x += 2) {
      if (board[y][x] == 1) {
        count += 2;
      }
    }

    if (count === board[y].length) {
      removedLines.push((y - 1) / 2);
    }
  }

  if (removedLines.length > 0) {
    // CLEAR COMPLETED LINES
    removedLines.forEach((p) => {
      addScore();

      board[p * 2].fill(0);
      board[p * 2 + 1].fill(0);
    });

    animationControl.animationState = "clearing";
    animationControl.animationStep = 0;
  }
}


///


// REMOVE COMPLETED LINES

function extraRemove(board) {
  if (animationControl.animationState !== "idle") return;
  if(previousY <= 0) return
  removedLines = [];

  let p = Math.round(previousY / 2);

  if (p >= 0 && p <= (board.length - 1) / 2) {
    removedLines.push(p, p - 1);
  }

  if (removedLines.length >= 0) {
    removedLines.forEach((p) => {
      addScore();

      board[p * 2].fill(0);
      board[p * 2 + 1].fill(0);
    });

    animationControl.animationState = "clearing";
    animationControl.animationStep = 0;
  }
}