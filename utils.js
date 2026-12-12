//BOARD
function genBoard(x, y, arr) {
  for (let i = 0; i < y; i++) {
    arr.push([]);

    for (let j = 0; j < x; j++) {
      arr[i].push(0);
    }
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
    let element = elementData.elementsArr[elementData.nextElement];
    let x = 5;
    if (
      elementData.elementsArr[elementData.nextElement].type == "line" ||
      elementData.elementsArr[elementData.nextElement].type == "element_J" ||
      elementData.elementsArr[elementData.nextElement].type == "element_L"
    ) {
      x = 6;
    } else if (elementData.elementsArr[elementData.nextElement].type == "cub") {
      x = 4;
    }

    let y = 4;

    let nextElementDir = element.positions[element.type][0];
    let displayIndex =
      element.type === "super"
        ? gameSetings.sElIndex
        : gameState.isNextBlockElement
          ? gameSetings.blockElIndex
          : gameSetings.elIndex;

    clearBoard(gameBoards.nextElement);

    for (let [dirX, dirY] of nextElementDir) {
      gameBoards.nextElement[y + dirY][x + dirX] = displayIndex;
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
    showEnd();
  }
 
  for (let y = 0; y < gamePlayParams.mainMatrixHeight; y++) {
    for (let x = 0; x < gamePlayParams.mainMatrixWidth; x++) {
      if (board[y][x] == 1) {

        // textSize(35);
        fill("#54484887");
        // text(
        //   "◾",
        //   x * gamePlayParams.mainMatrixCellSize +
        //     gamePlayParams.borderX / 2 -
        //     5,
        //   y * gamePlayParams.mainMatrixCellSize +
        //     gamePlayParams.borderX / 2 +
        //     25,
        // );
      } else if (board[y][x] == 2) {
        
        // textSize(35);
        fill("#2d7ebc87");
        // text(
        //   "🧊",
        //   x * gamePlayParams.mainMatrixCellSize +
        //     gamePlayParams.borderX / 2 -
        //     5,
        //   y * gamePlayParams.mainMatrixCellSize +
        //     gamePlayParams.borderX / 2 +
        //     25,
        // );
      } else if (board[y][x] == 3) {
        fill(random(255),random(255),random(255));
      } else {
        fill("#acacac");
      }
      noStroke();
      rect(
        x * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        y * gamePlayParams.mainMatrixCellSize + gamePlayParams.borderX / 2,
        gamePlayParams.mainMatrixCellSize,
        gamePlayParams.mainMatrixCellSize,
      );
    }
  }

  // BOARD GRID
  // if (!gameState.isEnd) {
  //   noFill();
  //   stroke(0);
  // } else {
  //   noFill();
  //  noStroke();
  // }
  noFill();
    stroke(0);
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
     

      if (gameBoards.nextElement[y][x] == 1) {
        fill("brown");
      } else if (gameBoards.nextElement[y][x] == 2) {
        fill("#347ad5");
      } else if (gameBoards.nextElement[y][x] == 3) {
        fill("red");
      } else {
        fill("#acacac");
      }
      noStroke();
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
  );

  text(
    "current  /\n" + scoreData.scoreValue,
    gamePlayParams.mainMatrixCellSize * board[0].length +
      gamePlayParams.borderX / 2 +
      30,
    gamePlayParams.secondMatrixCellSize * gamePlayParams.secondMatrixHeight +
      gamePlayParams.borderX +
      60,
  );
  text(
    "top \n" + scoreData.topScore,
    gamePlayParams.mainMatrixCellSize * board[0].length +
      gamePlayParams.borderX / 2 +
      220,
    gamePlayParams.secondMatrixCellSize * gamePlayParams.secondMatrixHeight +
      gamePlayParams.borderX +
      60,
  );
}

function addScore() {
  if(animationControl.removedLines.length >= 4) {
    scoreData.scoreValue += 2;
  }else {
    scoreData.scoreValue++;
  }

}

// CREATE ELEMENTS
function crateElements() {
  for (let i in elementData.elemTypes) {
    let element = new Element(
      gameSetings.startX,
      gameSetings.startY,
      elementData.elemTypes[i],
      gameSetings.elIndex,
    );
    elementData.elementsArr.push(element);
  }
}

//
function choseElement() {
  elementData.sCount++;
  elementData.elCount++;

  if (gameState.isNextBlockElement) {
    const promotedElem =
      elementData.elementsArr[elementData.gameElementArr[0]];
    if (promotedElem && promotedElem.type !== "super") {
      promotedElem.index = gameSetings.blockElIndex;
    }
    gameState.isNextBlockElement = false;
  }

  const upcomingActiveType =
    elementData.elementsArr[elementData.gameElementArr[0]]?.type;

  let nextElem;

  do {
    nextElem = Math.floor(Math.random() * elementData.elementsArr.length);
  } while (
    elementData.elementsArr[nextElem].type === "super" &&
    (elementData.sCount < 5 || upcomingActiveType === "super")
  );

  if (elementData.elementsArr[nextElem].type === "super") {
    elementData.sCount = 0;
  }

  if (
    gameState.isBlockElement &&
    nextElem === elementData.blockElem &&
    elementData.elementsArr[nextElem].type !== "super"
  ) {
    gameState.isBlockElement = false;
    gameState.isNextBlockElement = true;
  }

  elementData.gameElementArr.unshift(nextElem);
  elementData.gameElementArr.pop();

  if (elementData.elCount > 6 && !gameState.isBlockElement) {
    elementData.elCount = 0;
    makeElementBlock();
  }
}

function makeElementBlock() {
  elementData.blockElem = Math.floor(
    Math.random() * (elementData.elemTypes.length - 2),
  );
  gameState.isBlockElement = true;
}
// SCORE


function saveScore(score) {
  if (score > scoreData.topScore) {
    scoreData.topScore = score;
    localStorage.setItem("topScore", scoreData.topScore);
  }
}

function getTopScore() {
  let topScore = localStorage.getItem("topScore");
  return topScore;
}

/// END

function checkEnd() {
  if (gameState.isEnd) {
    noLoop();
    saveScore(scoreData.scoreValue);
    return;
  }

  if (!gameState.isRestart) {
    elementData.elementsArr[elementData.element].move();
  }
}
///

//
function showEnd() {
  clearBoard(gameBoards.main);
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

  const startX = Math.floor((gameBoards.main[0].length - textWidth) / 2);
  const startY = Math.floor((gameBoards.main.length - textHeight) / 2);

  const gameOver = [
    ...textToPoints("GAME", startX, startY),
    ...textToPoints("OVER", startX, startY + 7),
  ];
  gameOver.forEach(([x, y]) => {
    gameBoards.main[y][x] = 1;
  });
}

///
