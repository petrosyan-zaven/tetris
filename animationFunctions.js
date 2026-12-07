function gameAnimation() {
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
///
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



// START FALLING ANIMATION
function startFalling(board) {
    
  fallSource = board.map((row) => [...row]);

  animationControl.fallStep = 0;
  animationControl.animationState = "falling";
}