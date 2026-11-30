const board = [];
const nextElementBoard = [];
const elementsArr = [];
const elemTypes = ["line", "cub", "element_Z", "element_T", "super"];
let removedLines = [];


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
  isEnd : false,
  isMoved: false,
  isPausa: false,
  isBlockElement: false,
  isNextElTime: true,
}


crateElements();

let element = 0;

let scoreValue = 0;
let topScore = getTopScore() ?? 0;

let isKeyPressed = false;

let gameElementArr = [];

let activElement = Math.floor(Math.random() * (elementsArr.length - 1));
let nextElement = Math.floor(Math.random() * (elementsArr.length - 1));

let previousY = 0;

gameElementArr.push(activElement, nextElement);

let superRemoveTriggered = false;

let isRight = false;
let isLeft = false;
let keyIsDown = false;

let isSuperEle = false;
let sCount = 0;

let elCount = 0;
let blockElem = 0;

let addSpeedTime = 5;


addScore();


// REMOVE COMPLETED LINES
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
    gameState.isMoved = false;

    showNexElement();
  }

  checkEnd();
}

// CHECK GAME END AND MOVE ELEMENT
function checkEnd() {
  if (gameState.isEnd) {
    noLoop();
    console.log("end");

    saveScore(scoreValue);
    animationControl.speed
    return;
  }
  if (gameState.isBlockElement) {
    elementsArr[nextElement].index = 2;
    gameState.isBlockElement = false;
  }

  elementsArr[element].move();

}


function choseElement() {
  sCount++;
  elCount++;

  let nextElem = Math.floor(Math.random() * elementsArr.length);
  if (elementsArr[nextElem].type == "super" && sCount < 5) {
    sCount--;
    choseElement();
  } else if (gameState.isBlockElement && blockElem == nextElem) {
    console.log("hi");
    isBlock = true;
    gameState.isBlockElement = false;
  } else {
    if (elementsArr[nextElem].type == "super") {
      sCount = 0;
    }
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
