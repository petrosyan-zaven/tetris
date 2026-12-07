const spaceBtn = document.getElementById("space-btn");
const speedMBtn = document.getElementById("speedM-btn");
const speedPBtn = document.getElementById("speedP-btn");
const resScoreBtn = document.getElementById("resetScore-btn");
const topBtn = document.getElementById("t-btn");
const rightBtn = document.getElementById("r-btn");
const bottomBtn = document.getElementById("b-btn");
const leftBtn = document.getElementById("l-btn");
const resBtn = document.getElementById("res-btn");
const stopBtn = document.getElementById("stop-btn");
const startBtn = document.getElementById("start");

stopBtn.addEventListener("click", stop);
resBtn.addEventListener("click", restart);
spaceBtn.addEventListener("click", changePosition);

startBtn.addEventListener("click", (e) => {
  gameState.isOne = !gameState.isOne;
  if (gameState.isOne) {
    start();
  } else {
    end();
  }
  e.currentTarget.blur();
});

resScoreBtn.addEventListener("click", (e) => {
  localStorage.removeItem("topScore");
  topScore = 0;
  e.currentTarget.blur();
});

speedPBtn.addEventListener("click", (e) => {
  frameRate(animationControl.speed++);
  e.currentTarget.blur();
});

speedMBtn.addEventListener("click", (e) => {
  if (animationControl.speed > minSpeed) {
    frameRate(animationControl.speed--);
  }
  e.currentTarget.blur();
});

rightBtn.addEventListener("click", (e) => {
  elementsArr[element].right();
  e.currentTarget.blur();
});

leftBtn.addEventListener("click", (e) => {
  elementsArr[element].left();
  e.currentTarget.blur();
});

bottomBtn.addEventListener("mousedown", (e) => {
  gameState.keyIsDown = true;
  e.currentTarget.blur();
});
bottomBtn.addEventListener("mouseup", () => {
  gameState.keyIsDown = false;
});

function gameManagement() {
  if (animationControl.animationState !== "idle") {
    return;
  }
  if (gameState.isRight) {
    elementsArr[element].right();
  } else if (gameState.isLeft) {
    elementsArr[element].left();
  }

  if (gameState.keyIsDown) {
    frameRate(animationControl.speed + 10);
  } else {
    animationControl.speed - 10;
    frameRate(animationControl.speed);
  }
}

function keyPressed() {
  if (keyCode == 80) {
    stop();
  }
  if (keyCode == 39) {
    gameState.isRight = true;
  } else if (keyCode == 37) {
    gameState.isLeft = true;
  }

  if (keyCode == 32) {
    changePosition();
  }

  if (keyCode == 40) {
    gameState.keyIsDown = true;
  }
}

function keyReleased() {
  if (keyCode == 40) {
    gameState.keyIsDown = false;
  }

  if (keyCode == 39) {
    gameState.isRight = false;
  } else if (keyCode == 37) {
    gameState.isLeft = false;
  }
}

function start() {
  gameState.isOne = true;
  gameState.isNextElTime = false;
  activElement = Math.floor(Math.random() * (elementsArr.length - 1));
  nextElement = Math.floor(Math.random() * (elementsArr.length - 1));
  gameElementArr = [nextElement, activElement];
  element = gameElementArr[1];
  loop();
}

function end() {
  clearBoard(nextElementBoard);
  clearBoard(board);
  gameState.isBlockElement = false;
  gameState.isNextBlockElement = false;

  gameElementArr = [];
  scoreValue = 0;

  animationControl.animationState = "idle";
  animationControl.speed = 4;
  minSpeed = 4;

  previousY = -1;
  isSuperEle = false;
  sCount = 0;

  elCount = 0;
  blockElem = 0;

  addSpeedTime = 5;

  gameState.isNextElTime = true;

  elementsArr.forEach((el) => {
    el.x = gameSetings.startX;
    el.y = gameSetings.startY;
    el.positionIndex = 0;
    el.index = el.type === "super" ? gameSetings.sElIndex : gameSetings.elIndex;
    noLoop();
  });
}

function stop() {
  gameState.isPausa = !gameState.isPausa;
  if (gameState.isPausa) {
    noLoop();
  } else {
    loop();
  }
}

function restart() {
  gameState.isRestart = true;
  end();

  setTimeout(() => {
    start();

    gameState.isRestart = false;
    loop();
  }, 1000);

  if (gameState.isEnd) {
    gameState.isEnd = !gameState.isEnd;
    loop();
  }

  showNexElement();
}

function changePosition() {
  if (
    gameState.isEnd ||
    gameState.isPausa ||
    gameState.isRestart ||
    animationControl.animationState !== "idle" ||
    gameState.isNextElTime
  ) {
    return;
  }

  if (elementsArr[element].type != "super") {
    elementsArr[element].changePosition();
  } else {
    previousY = elementsArr[element].y;
    elementsArr[element].clear();
    extraRemove(board);
    gameState.isNextElTime = true;
    elementsArr[element].canMove = false;
    let newElement = new Element(
      gameSetings.startX,
      gameSetings.startY,
      "super",
      gameSetings.elIndex,
    );
    elementsArr.splice(element, 1, newElement);
  }
}
