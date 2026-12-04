const board = [];
const nextElementBoard = [];
const elementsArr = [];
const elemTypes = ["line", "cub", "element_Z", "element_T", "super"];
let removedLines = [];
let gameElementArr = [];

const gamePlayParams = {
  borderX: 80,
  borderY: 50,

  mainMatrixWidth: 20,
  mainMatrixHeight: 30,

  secondMatrixWidth: 10,
  secondMatrixHeight: 12,

  mainMatrixCellSize: 30,
  secondMatrixCellSize: 20,

  buttondsPart: 400,

  get mainDisplayWidth() {
    return (
      this.mainMatrixWidth * this.mainMatrixCellSize +
      this.secondMatrixWidth * this.secondMatrixCellSize
    );
  },

  get mainDisplayHeight() {
    return this.mainMatrixHeight * this.mainMatrixCellSize;
  },

  get deviceWidth() {
    return this.mainDisplayWidth + 2 * this.borderX;
  },

  get deviceHeight() {
    return this.mainDisplayHeight + this.borderY + this.buttondsPart;
  },
};

const gameSetings = {
  startX: 10,
  startY: 0,
  elIndex: 1,
  sElIndex: 3,
  blockElIndex: 2,
};

const animationControl = {
  speed: 4,
  animationState: "idle",
  animationStep: 0,
  fallStep : 0,
  clearDelay: 6,
  fallSpeed: 0,

};

const gameState = {
  isOne: false,
  isEnd : false,
  isMoved: false,
  isPausa: false,
  isBlockElement: false,
  isNextElTime: true,
  isRestart: false,
}

let isNextBlockElement = false;
crateElements();

let element = 0;

let scoreValue = 0;
let topScore = getTopScore() ?? 0;

let isKeyPressed = false;



let activElement = Math.floor(Math.random() * (elementsArr.length - 1));
let nextElement = Math.floor(Math.random() * (elementsArr.length - 1));

let previousY = 0;

gameElementArr.push(activElement, nextElement);


let isRight = false;
let isLeft = false;
let keyIsDown = false;

let isSuperEle = false;
let sCount = 0;

let elCount = 0;
let blockElem = 0;

let addSpeedTime = 5;


addScore();




// START FALLING ANIMATION
function startFalling(board) {
  // Save current board
  fallSource = board.map((row) => [...row]);

  animationControl.fallStep = 0;
  animationControl.animationState = "falling";
}

let fallSource = [];

function animateFalling(board) {
  saveScore(scoreValue);
  let maxSteps = removedLines.length;

  animationControl.fallStep++;

  let newBoard = Array.from({ length: board.length }, () =>
    Array(board[0].length).fill(0),
  );

  for (let l = 0; l < board.length / 2; l++) {
    // Skip deleted lines
    if (removedLines.includes(l)) continue;

    // Count deleted lines below
    let shift = removedLines.filter((line) => line > l).length;

    let destination = l + Math.min(animationControl.fallStep, shift);

    // Normal element (2 board rows)
    newBoard[destination * 2] = [...fallSource[l * 2]];
    newBoard[destination * 2 + 1] = [...fallSource[l * 2 + 1]];
  }

  board.splice(0, board.length, ...newBoard);

  if (animationControl.fallStep >= maxSteps) {
    animationControl.animationState = "idle";
    removedLines = [];
  }
}
// CREATE BOARDS
genBoard(
  gamePlayParams.mainMatrixWidth,
  gamePlayParams.mainMatrixHeight,
  board,
);
genBoard(gamePlayParams.secondMatrixWidth, gamePlayParams.secondMatrixHeight, nextElementBoard);

function setup() {
  let canvas = createCanvas(
    gamePlayParams.deviceWidth,
    gamePlayParams.deviceHeight,
  );
  canvas.parent("game-box")
  background("black");
  frameRate(animationControl.speed);
}

// DRAW
function draw() {
  background("#000")
  gameManagement();

  if(scoreValue >= addSpeedTime) {
    addSpeedTime += 5;
    animationControl.speed += 2;
  }
  
  // CHECK LINES WHEN ANIMATION IS IDLE
  if (gameState.isNextElTime && animationControl.animationState === "idle") {
    if (elementsArr[element].type === "super" && previousY >= 0) {
      extraRemove(board);
    } else if (elementsArr[element].type !== "super") {
      removeLine(board);
    }
  }

  if (animationControl.animationState === "clearing") {
    animationControl.animationStep++;

    if (animationControl.animationStep >= animationControl.clearDelay) {
      startFalling(board);
    }
  } else if (animationControl.animationState === "falling") {
    animationControl.animationStep++;

    if (animationControl.animationStep >= animationControl.fallSpeed) {
      animationControl.animationStep = 0;
      animateFalling(board);
    }
  }

  // RENDER
  renderGAme(board);

  if (animationControl.animationState !== "idle") {
    return;
  }

  // CREATE / CHOOSE NEW ELEMENT
  if (gameState.isNextElTime) {
    gameState.isNextElTime = false;

    choseElement();

    element = gameElementArr[1];
    nextElement = gameElementArr[0];

   
  }

  if(gameState.isOne &&  !gameState.isRestart) {
    showNexElement();
    checkEnd();
   }
  
}

let t = false

function checkEnd() {
  if (gameState.isEnd) {
    noLoop();
    saveScore(scoreValue);
    return;
  }

  if (gameState.isBlockElement && elementsArr[nextElement].type !== "super" && t  ) {
    elementsArr[nextElement].index = 2;
    gameState.isBlockElement = false;
    t = false
  }

  if (!gameState.isRestart) {
    elementsArr[element].move();
  }
}

function choseElement() {
  sCount++;
  elCount++;

  let nextElem;
  
  do {
    nextElem = Math.floor(Math.random() * elementsArr.length);
  } while (elementsArr[nextElem].type === "super" && sCount < 5);
 if (gameState.isBlockElement && nextElem === blockElem ) {
    gameState.isBlockElement = false;
    t = true;
  } else {
    if (elementsArr[nextElem].type === "super" ) sCount = 0;
    gameElementArr.unshift(nextElem);
    gameElementArr.pop();
  }

  if (elCount > 6 && !gameState.isBlockElement) {
    elCount = 0;
    makeElementBlock();
  }
}


function makeElementBlock() {
  blockElem = Math.floor(Math.random() * (elemTypes.length - 2));
  gameState.isBlockElement = true;
}
// CHECK GAME END AND MOVE ELEMENT
// function checkEnd() {
//   if (gameState.isEnd) {
//     noLoop();
//     console.log("end");

//     saveScore(scoreValue);
//     animationControl.speed
//     return;
//   }
//   if (gameState.isBlockElement && elementsArr[nextElement].type != "super") {
//     elementsArr[nextElement].index = 2;
//     gameState.isBlockElement = false;
//   }

//   if(!gameState.isRestart) {
//     elementsArr[element].move();
//   }

// }


// function choseElement() {
//   sCount++;
//   elCount++;

//   let nextElem = Math.floor(Math.random() * elementsArr.length);
//   if (elementsArr[nextElem].type == "super" && sCount < 5) {
//     sCount--;
//     choseElement();
//   } else if (gameState.isBlockElement && blockElem == nextElem) {
//     gameState.isBlockElement = false;
//   } else {
//     if (elementsArr[nextElem].type == "super") {
//       sCount = 0;
//     }
//     gameElementArr.unshift(nextElem);
//     gameElementArr.pop();
//   }
//   if (elCount > 6 && !gameState.isBlockElement) {
//     elCount = 0;
//     makeElementBlock();
//   }
// }

// function makeElementBlock() {
//   blockElem = Math.floor(Math.random() * (elemTypes.length - 2));
//   gameState.isBlockElement = true;
// }
