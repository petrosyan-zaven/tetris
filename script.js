const gameBoards = {
  main: [],
  nextElement: [],
};
let s = (window.innerHeight * 2.1 ) / 100 +3
const gamePlayParams = {
  borderX: 80,
  borderY: 30,

  mainMatrixWidth: 24,
  mainMatrixHeight: 40,

  secondMatrixWidth: 10,
  secondMatrixHeight: 12,

  get mainMatrixCellSize () {
     return Math.round((window.innerHeight * 2 ) / 100 )
  },
  
  secondMatrixCellSize: 15,

  buttondsPart: 100,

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
console.log((window.innerHeight * 2 ) / 100  + 3);

const gameSetings = {
  startX: 12,
  startY: 0,
  elIndex: 1,
  sElIndex: 3,
  blockElIndex: 2,
  mover: 0,

};

const animationControl = {
  speed: 35,
  minSpeed: 35,
  animationState: "idle",
  animationStep: 0,
  fallStep: 0,
  clearDelay: 30,
  fallSpeed: 0,
  removedLines: [],
  fallSource: [],
};

const gameState = {
  isOne: false,
  isEnd: false,
  isMoved: false,
  isPausa: false,
  isBlockElement: false,
  isNextBlockElement: false,
  isNextElTime: true,
  isRestart: false,
  isRight: false,
  isLeft: false,
  keyIsDown: false,
  isKeyPressed: false,
  isSuperEle: false,
  t: false,
};

const elementData = {
  elementsArr: [],
  elemTypes: [
    "line",
    "cub",
    "element_Z",
    "element_T",
    "element_L",
    "element_L",
    "super",
  ],

  gameElementArr: [],
  element: 0,
  activElement: 0,
  nextElement: 0,
  previousY: 0,
  sCount: 0,
  elCount: 0,
  blockElem: 0,
};

const scoreData = {
  scoreValue: 0,
  topScore: getTopScore() ?? 0,
  addSpeedTime: 5,
};

crateElements();

elementData.activElement = Math.floor(
  Math.random() * (elementData.elementsArr.length - 1),
);
elementData.nextElement = Math.floor(
  Math.random() * (elementData.elementsArr.length - 1),
);

elementData.gameElementArr.push(
  elementData.activElement,
  elementData.nextElement,
);

// CREATE BOARDS
genBoard(
  gamePlayParams.mainMatrixWidth,
  gamePlayParams.mainMatrixHeight,
  gameBoards.main,
);
genBoard(
  gamePlayParams.secondMatrixWidth,
  gamePlayParams.secondMatrixHeight,
  gameBoards.nextElement,
);

function setup() {
  let canvas = createCanvas(
    gamePlayParams.deviceWidth,
    gamePlayParams.deviceHeight,
  );
  canvas.parent("game-box");
  background("black");
}

// DRAW
function draw() {
  background("#000");
  gameManagement();

  gameAnimation();

  renderGAme(gameBoards.main);

  if (animationControl.animationState !== "idle") {
    return;
  }

  // CREATE / CHOOSE NEW ELEMENT
  if (gameState.isNextElTime) {
    gameState.isNextElTime = false;

    choseElement();

    elementData.element = elementData.gameElementArr[1];
    elementData.nextElement = elementData.gameElementArr[0];
  }
  gameSetings.mover++
  if(gameSetings.mover >= animationControl.speed) {

  if (gameState.isOne && !gameState.isRestart) {
    showNexElement();
    checkEnd();
  }
  gameSetings.mover = 0
}
}



