const uiElements = {
  gameBox: null,
  resBtn: null,
  resScoreBtn: null,
  speedMBtn: null,
  speedPBtn: null,
  stopBtn: null,
  startBtn: null,
  gameBox : null,
};


const yesBtn = document.getElementById("yes");
const gameInfo = document.getElementById("gameInfo")
let isInfo = true;



function createDomElement(tagName, { id, className, text } = {}) {
  const el = document.createElement(tagName);
  if (id) el.id = id;
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}



function initGameDOM() {
  uiElements.gameBox = createDomElement("div", {
    id: "game-box",
    className: "hide",
  });
  const buttonsWrapper = createDomElement("div", { className: "buttons" });
  const smolBtnBox = createDomElement("div", { className: "smol-btn-box" });
  const controlBtn = createDomElement("div", { className: "control-btn" });
  const leftBox = createDomElement("div", { className: "left" });
  const rightBox = createDomElement("div", { className: "right" });

  const topButtonsConfig = [
    { key: "resBtn", id: "res-btn", className: "sBtn", text: "res" },
    { key: "resScoreBtn", id: "resetScore-btn", className: "sBtn", text: "r / s" },
    { key: "speedMBtn", id: "speedM-btn", className: "sBtn", text: "speed-" },
    { key: "speedPBtn", id: "speedP-btn", className: "sBtn", text: "speed+" },
    { key: "stopBtn", id: "stop-btn", className: "sBtn", text: "stop" },
    { key: "startBtn", id: "start", className: "sBtn", text: "on/off" },
  ];


  topButtonsConfig.forEach(({ key, id, className, text }) => {
    const btn = createDomElement("button", { id, className, text });
    uiElements[key] = btn;
    smolBtnBox.appendChild(btn);
  });

  
  controlBtn.append(leftBox, rightBox);
  buttonsWrapper.append(smolBtnBox, controlBtn);
  uiElements.gameBox.appendChild(buttonsWrapper);

  uiElements.gameBox = uiElements.gameBox;
  document.body.prepend(uiElements.gameBox);
}

 initGameDOM();
 yesBtn.addEventListener("click", () => {
  gameInfo.classList.add("hide");

  uiElements.gameBox.classList.remove("hide");
  uiElements.gameBox.classList.add("game-box");

});

uiElements.stopBtn.addEventListener("click", stop);
uiElements.resBtn.addEventListener("click", restart);

uiElements.startBtn.addEventListener("click", (e) => {
  gameState.isOne = !gameState.isOne;
  if (gameState.isOne) {
    start();
  } else {
    end();
  }
  e.currentTarget.blur();
});

uiElements.resScoreBtn.addEventListener("click", (e) => {
  localStorage.removeItem("topScore");
  scoreData.topScore = 0;
  e.currentTarget.blur();
});

uiElements.speedPBtn.addEventListener("click", (e) => {
  animationControl.speed-=2;
  e.currentTarget.blur();
});

uiElements.speedMBtn.addEventListener("click", (e) => {
  if (animationControl.speed < animationControl.minSpeed) {
    animationControl.speed+=2;
  }
  e.currentTarget.blur();
});


function gameManagement() {
  if (animationControl.animationState !== "idle") {
    return;
  }

}

function keyPressed() {
  
  if (keyCode == 80) {
    stop();
  }

  if (keyCode == 32) {
    changePosition();
  }

  if (keyCode == 40) {
    gameState.keyIsDown = true;
  }
}

window.addEventListener("keydown", (e) => {
  if ([32, 37, 38, 39, 40].includes(e.keyCode)) {
    e.preventDefault();
  }

  if (
    !gameState.isOne ||
    gameState.isEnd ||
    gameState.isPausa ||
    gameState.isRestart ||
    animationControl.animationState !== "idle" ||
    gameState.isNextElTime
  ) {
    return;
  }

  if (e.keyCode === 39) {
    elementData.elementsArr[elementData.element].right();
  } else if (e.keyCode === 37) {
    elementData.elementsArr[elementData.element].left();
  } else if (e.keyCode === 40) {
    elementData.elementsArr[elementData.element].down();
  }
});
function keyReleased() {

  
  if (keyCode == 40) {
    gameState.keyIsDown = false;
  }

}

function start() {
  gameState.isOne = true;
  gameState.isNextElTime = false;
  elementData.activElement = Math.floor(
    Math.random() * (elementData.elementsArr.length - 1),
  );
  elementData.nextElement = Math.floor(
    Math.random() * (elementData.elementsArr.length - 1),
  );
  elementData.gameElementArr = [
    elementData.nextElement,
    elementData.activElement,
  ];
  elementData.element = elementData.gameElementArr[1];
  loop();
}

function end() {
  clearBoard(gameBoards.nextElement);
  clearBoard(gameBoards.main);
  gameState.isBlockElement = false;
  gameState.isNextBlockElement = false;

  elementData.gameElementArr = [];
  scoreData.scoreValue = 0;

  animationControl.animationState = "idle";
  animationControl.speed = 35;
  animationControl.minSpeed = 35;

  elementData.previousY = -1;
  gameState.isSuperEle = false;
  elementData.sCount = 0;

  elementData.elCount = 0;
  elementData.blockElem = 0;

  scoreData.addSpeedTime = 5;

  gameState.isNextElTime = true;

  elementData.elementsArr.forEach((el) => {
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
    !gameState.isOne ||
    gameState.isEnd ||
    gameState.isPausa ||
    gameState.isRestart ||
    animationControl.animationState !== "idle" ||
    gameState.isNextElTime
  ) {
    return;
  }

  if (elementData.elementsArr[elementData.element].type != "super") {
    elementData.elementsArr[elementData.element].changePosition();
  } else {
    elementData.previousY = elementData.elementsArr[elementData.element].y;
    elementData.elementsArr[elementData.element].clear();
    extraRemove(gameBoards.main);
    gameState.isNextElTime = true;
    elementData.elementsArr[elementData.element].canMove = false;
    let newElement = new Element(
      gameSetings.startX,
      gameSetings.startY,
      "super",
      gameSetings.elIndex,
    );
    elementData.elementsArr.splice(elementData.element, 1, newElement);
  }
}
