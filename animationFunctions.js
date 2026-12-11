function gameAnimation() {
  if (scoreData.scoreValue >= scoreData.addSpeedTime) {
    scoreData.addSpeedTime += 5;
    animationControl.speed -= 2;
  }

  // CHECK LINES WHEN ANIMATION IS IDLE
  if (gameState.isNextElTime && animationControl.animationState === "idle") {
    if (
      elementData.elementsArr[elementData.element].type === "super" &&
      elementData.previousY >= 0
    ) {
      extraRemove(gameBoards.main);
    } else if (elementData.elementsArr[elementData.element].type !== "super") {
      removeLine(gameBoards.main);
    }
  }

  if (animationControl.animationState === "clearing") {
    animationControl.animationStep++;

    if (animationControl.animationStep >= animationControl.speed - 5) {
      startFalling(gameBoards.main);
    }
  } else if (animationControl.animationState === "falling") {
    animationControl.animationStep++;

    if (animationControl.animationStep >= animationControl.fallSpeed) {
      animationControl.animationStep = 0;
      animateFalling(gameBoards.main);
    }
  }
}

//

function removeLine(board) {
  
  
  if (animationControl.animationState !== "idle") return;

  animationControl.removedLines = [];

  for (let y = board.length - 1; y >= 1; y -= 2) {
    let count = 0;

    for (let x = 0; x < board[y].length; x += 2) {
      if (board[y][x] == 1) {
        count += 2;
      }
    }

    if (count === board[y].length) {
      animationControl.removedLines.push((y - 1) / 2);
    }
  }

  if (animationControl.removedLines.length > 0) {
    // CLEAR COMPLETED LINES
    animationControl.removedLines.forEach((p) => {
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
  if (elementData.previousY <= 0) return;
  animationControl.removedLines = [];

  let p = Math.round(elementData.previousY / 2);
  elementData.previousY = -1;

  if (p >= 0 && p <= (board.length - 1) / 2) {
    animationControl.removedLines.push(p);
    if (p - 1 >= 0) {
      animationControl.removedLines.push(p - 1);
    }
  }

  if (animationControl.removedLines.length > 0) {
    animationControl.removedLines.forEach((p) => {
      addScore();

      board[p * 2].fill(0);
      board[p * 2 + 1].fill(0);
    });

    animationControl.animationState = "clearing";
    animationControl.animationStep = 0;
  }
}
///
function animateFalling(board) {
  saveScore(scoreData.scoreValue);
  let maxSteps = animationControl.removedLines.length;

  animationControl.fallStep++;

  let newBoard = Array.from({ length: board.length }, () =>
    Array(board[0].length).fill(0),
  );

  for (let l = 0; l < board.length / 2; l++) {
    if (animationControl.removedLines.includes(l)) continue;

    let shift = animationControl.removedLines.filter((line) => line > l).length;

    let destination = l + Math.min(animationControl.fallStep, shift);

    newBoard[destination * 2] = [...animationControl.fallSource[l * 2]];
    newBoard[destination * 2 + 1] = [...animationControl.fallSource[l * 2 + 1]];
  }

  board.splice(0, board.length, ...newBoard);

  if (animationControl.fallStep >= maxSteps) {
    animationControl.animationState = "idle";
    animationControl.removedLines = [];
  }
}

// START FALLING ANIMATION
function startFalling(board) {
  animationControl.fallSource = board.map((row) => [...row]);

  animationControl.fallStep = 0;
  animationControl.animationState = "falling";
}