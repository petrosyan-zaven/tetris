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

// let GAME = [
//   "110 010 101 111",
//   "100 101 111 100",
//   "101 111 111 110",
//   "101 101 101 100",
//   "110 101 101 111",
// ];

// let OVER = [
//   "111 101 111 110",
//   "101 101 100 101",
//   "101 101 111 110",
//   "101 010 100 101",
//   "111 010 111 110",
// ];

// for (let i = 0; i < 5; i++) {
//   for (let j = 0; j < 19; j++) {
//     if (GAME[i][j] == "1") {
//       arr[i + 8][j + 2] = 1;
//     }

//     if (OVER[i][j] == "1") {
//       arr[i + 16][j + 2] = 1;
//     }
//   }
// }
// let arr = [];

const font = {
  G: ["111", "100", "101", "101", "111"],
  A: ["111", "101", "111", "101", "101"],
  M: ["101", "111", "111", "101", "101"],
  E: ["111", "100", "110", "100", "111"],
  O: ["111", "101", "101", "101", "111"],
  V: ["101", "101", "101", "101", "010"],
  R: ["110", "101", "110", "101", "101"],
};

// Վերադարձնում է [x, y] կոորդինատների ցուցակ տվյալ տեքստի համար


// gameOver.forEach(([x, y]) => {
//   board[y][x] = 1;
// });

// let gameOver = [
// [1,1],[2,1],[3,1],[4,1],[1,2],[1,3],[3,3],[4,3],[1,4],[4,4],[1,5],[2,5],[3,5],[4,5], // G

// [6,5],[6,4],[6,3],[6,2],[7,1],[8,1],[9,1],[10,2],[10,3],[10,4],[9,5],[8,5],[7,5],[8,3],[9,3], // A

// [12,5],[12,4],[12,3],[12,2],[12,1],[13,2],[14,3],[15,2],[16,1],[16,2],[16,3],[16,4],[16,5], // M

// [18,1],[19,1],[20,1],[18,2],[18,3],[19,3],[20,3],[18,4],[18,5],[19,5],[20,5], // E

// // OVER
//  [1,7],[2,7],
//   [0,8],[3,8],
//   [0,9],[3,9],
//   [0,10],[3,10],
//   [0,11],[3,11],
//   [1,12],[2,12],

//   // V
//   [5,7],[9,7],
//   [6,8],[8,8],
//   [6,9],[8,9],
//   [7,10],
//   [7,11],
//   [7,12],

//   // E
//   [11,7],[12,7],[13,7],
//   [10,8],
//   [10,9],[11,9],[12,9],[13,9],
//   [10,10],
//   [10,11],
//   [10,12],[11,12],[12,12],[13,12],

//   // R
//   [15,7],[16,7],[17,7],[18,7],
//   [14,8],[18,8],
//   [14,9],[15,9],[16,9],[17,9],
//   [14,10],[16,10],
//   [14,11],[17,11],
//   [14,12],[18,12]
// ]

// for (let i = 0; i < 30; i++) {
//   arr.push([]);

//   for (let j = 0; j < 20; j++) {
//     arr[i].push(0);
//   }
// }

// let GAME = [
//   "0111 0110 1001 1111",
//   "1000 1001 1101 1000",
//   "1000 1001 1011 1000",
//   "1011 1111 1001 1110",
//   "1001 1001 1001 1000",
//   "1001 1001 1001 1000",
//   "0111 1001 1001 1111",
// ];

// let OVER = [
//   "0110 1001 1110 0110",
//   "1001 1001 1001 1001",
//   "1001 1001 1001 1001",
//   "1001 1001 1110 1001",
//   "1001 1001 1010 1010",
//   "1001 0110 1001 1001",
//   "0110 0110 1001 1001",
// ];

// GAME
// for (let i = 0; i < 7; i++) {
//   for (let j = 0; j < 19; j++) {
//     if (GAME[i][j] == "1") {
//       arr[i + 4][j] = 1;
//     }
//   }
// }

// // OVER
// for (let i = 0; i < 7; i++) {
//   for (let j = 0; j < 19; j++) {
//     if (OVER[i][j] == "1") {
//       arr[i + 17][j] = 1;
//     }
//   }
// }
//

function showNexElement() {
  let element = elementsArr[nextElement];
  let x = 5;
  if (elementsArr[nextElement].type == "line") {
    x = 6;
  } else if (elementsArr[nextElement].type == "cub") {
    x = 4;
  }

  let y = 2;

  let nextElementDir = element.positions[element.type][0];

  clearBoard(nextElementBoard);

  for (let [dirX, dirY] of nextElementDir) {
    nextElementBoard[y + dirY][x + dirX] = element.index;
  }
}

///

function clearBoard(board) {
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      board[y][x] = 0;
    }
  }
}

//

// RENDER GAME
function renderGAme(board) {

if(gameState.isEnd) {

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
// for (let i = 0; i < 7; i++) {
//   for (let j = 0; j < 19; j++) {
//     if (GAME[i][j] == "1") {
//       board[i + 4][j] = 1;
//     }
//   }
// }

// // OVER
// for (let i = 0; i < 7; i++) {
//   for (let j = 0; j < 19; j++) {
//     if (OVER[i][j] == "1") {
//     board[i + 17][j] = 1;
//     }
//   }
// }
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
            gamePlayParams.borderX / 2 -
            6,
          y * gamePlayParams.mainMatrixCellSize +
            gamePlayParams.borderX / 2 +
            30,
        );
      } else if (board[y][x] == 2) {
        fill("#000");
      } else if (board[y][x] == 3) {
        fill("yellow");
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
  if(!gameState.isEnd) {
       noFill();
       stroke(0);
  } else {
     noFill();
    noStroke()
  }
  // strokeWeight(2);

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
        fill("green");
      } else if (nextElementBoard[y][x] == 2) {
        fill("#000");
      } else if (nextElementBoard[y][x] == 3) {
        fill("yellow");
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
      gamePlayParams.borderX ,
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

// let gameOver = [
//  [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
//  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
// ]