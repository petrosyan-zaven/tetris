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

stopBtn.addEventListener("click", stop);
resBtn.addEventListener("click", restart);
spaceBtn.addEventListener("click", changePosition);

resScoreBtn.addEventListener("click", () => {
  localStorage.removeItem("topScore");
  topScore = 0;
});

speedPBtn.addEventListener("click", () => {
  frameRate(animationControl.speed++);
});

speedMBtn.addEventListener("click", () => {
  frameRate(animationControl.speed--);
});

rightBtn.addEventListener("click", () => {
  elementsArr[element].right();
});

leftBtn.addEventListener("click", () => {
  elementsArr[element].left();
  console.log("l");
});
function gameManagement() {
  if (animationControl.animationState !== "idle") {
    return;
  }
  if (isRight) {
    elementsArr[element].right();
  } else if (isLeft) {
    elementsArr[element].left();
  }

  if (keyIsDown) {
    frameRate(animationControl.speed + 10);
  } else {
    animationControl.speed - 10;
    frameRate(animationControl.speed);
  }
}

bottomBtn.addEventListener("mousedown", () => {
  keyIsDown = true;
});
bottomBtn.addEventListener("mouseup", () => {
  keyIsDown = false;
  console.log(keyIsDown);
});
function keyPressed() {
  if (keyCode == 80) {
    stop();
  }
  if (keyCode == 39) {
    isRight = true;
  } else if (keyCode == 37) {
    isLeft = true;
  }

  if (keyCode == 32) {
    changePosition();
  }

  if (keyCode == 40) {
    keyIsDown = true;
  }
}

function keyReleased() {
  if (keyCode == 40) {
    keyIsDown = false;
  }

  if (keyCode == 39) {
    isRight = false;
  } else if (keyCode == 37) {
    isLeft = false;
  }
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
  clearBoard(board);

  scoreValue = 0;

  animationControl.animationState = "idle";
  animationControl.speed = 4;

  gameState.isMoved = false;
  superRemoveTriggered = false;
  previousY = 0;
  noLoop();
  gameState.isNextElTime = true;

  if (element !== undefined && elementsArr[element]) {
    elementsArr[element].y = 0;
  }
  setTimeout(() => {
    loop();
  }, 1000);

  if (gameState.isEnd) {
    gameState.isEnd = !gameState.isEnd;
    loop();
  }

  showNexElement();
}

function changePosition() {
  if (elementsArr[element].type != "super") {
    elementsArr[element].changePosition();
  } else {
    previousY = elementsArr[element].y;
    extraRemove(board);
    board[elementsArr[element].y[elementsArr[element].x]] = 0;
    gameState.isNextElTime = true;
    elementsArr[element].canMove = false;
    let newElement = new Element(
      gameSetings.startX,
      gameSetings.startY,
      "super",
      gameSetings.elIndex,
    );
    elementsArr.splice(element, 1, newElement);

    previousY = 0;
  }
}
