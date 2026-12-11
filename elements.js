class Element {
  constructor(x, y, type, index) {
    this.x = x;
    this.y = y;
    this.canMove = true;
    this.type = type;
    this.index = this.type == "super" ? 3 : 1;

    this.positions = {
      line: [
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-3, 0],
          [-3, 1],
          [-4, 0],
          [-4, 1],
          [2, 0],
          [2, 1],
          [3, 0],
          [3, 1],
        ],

        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [0, 6],
          [0, 7],
          [1, 6],
          [1, 7],
        ],
      ],
      element_T: [
        [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, 2],
          [-2, 2],
          [-2, 3],
          [-1, 3],
          [0, 2],
          [1, 2],
          [0, 3],
          [1, 3],
          [2, 2],
          [3, 2],
          [2, 3],
          [3, 3],
        ],
        [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, -1],
          [-2, -1],
          [-2, -2],
          [-1, -2],
          [0, -1],
          [0, -2],
          [1, -2],
          [1, -1],
          [2, -1],
          [2, -2],
          [3, -2],
          [3, -1],
        ],

        [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
          [-1, -1],
          [-2, -1],
          [-2, -2],
          [-1, -2],
          [-1, 0],
          [-2, 0],
          [-2, 1],
          [-1, 1],
          [-1, 2],
          [-2, 2],
          [-1, 3],
          [-2, 3],
        ],

        [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
          [2, -1],
          [3, -1],
          [2, -2],
          [3, -2],
          [2, 0],
          [3, 0],
          [2, 1],
          [3, 1],
          [2, 2],
          [3, 2],
          [2, 3],
          [3, 3],
        ],
      ],
      element_Z: [
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [0, 2],
          [1, 2],
          [0, 3],
          [1, 3],
          [2, 2],
          [3, 2],
          [2, 3],
          [3, 3],
        ],

        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, -1],
          [1, -1],
          [0, -2],
          [1, -2],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-1, 2],
          [-1, 3],
          [-2, 2],
          [-2, 3],
        ],

        [
          [0, 0],
          [0, -1],
          [1, 0],
          [1, -1],
          [2, 0],
          [2, -1],
          [3, 0],
          [3, -1],
          [-2, 2],
          [-1, 2],
          [0, 2],
          [1, 2],
          [-2, 1],
          [-1, 1],
          [0, 1],
          [1, 1],
        ],

        [
          [0, 0],
          [0, -1],
          [1, 0],
          [1, -1],
          [0, 1],
          [0, 2],
          [1, 1],
          [1, 2],
          [2, 1],
          [2, 2],
          [3, 1],
          [3, 2],
          [2, 3],
          [2, 4],
          [3, 3],
          [3, 4],
        ],
      ],
      cub: [
        [
          [0, 0],
          [1, 0],
          [2, 0],
          [3, 0],
          [0, 1],
          [1, 1],
          [2, 1],
          [3, 1],
          [0, 2],
          [1, 2],
          [2, 2],
          [3, 2],
          [0, 3],
          [1, 3],
          [2, 3],
          [3, 3],
        ],
      ],
      element_J: [
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-3, 0],
          [-3, 1],
          [-4, 0],
          [-4, 1],
          [2, 0],
          [2, 1],
          [3, 0],
          [3, 1],
          [3,2],
          [3,3],
          [2,2],
          [2,3]
        ],

        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [0, 6],
          [0, 7],
          [1, 6],
          [1, 7],
          [-1,7],
          [-1,6],
          [-2,7],
          [-2,6],
        ],

        [

          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-3, 0],
          [-3, 1],
          [-4, 0],
          [-4, 1],
          [-3, -1],
          [-4,-1],
          [-3, -2],
          [-4, -2],
          [2, 0],
          [2, 1],
          [3, 0],
          [3, 1],

        ],
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [0, 6],
          [0, 7],
          [1, 6],
          [1, 7],
          [2,0],
          [2,1],
          [3,0],
          [3,1],
        ],
      ],
      element_L: [
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-3, 0],
          [-3, 1],
          [-4, 0],
          [-4, 1],
          [2, 0],
          [2, 1],
          [3, 0],
          [3, 1],
          [3,-1],
          [3,-2],
          [2,-1],
          [2,-2]
        ],

        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [0, 6],
          [0, 7],
          [1, 6],
          [1, 7],
          [2,7],
          [2,6],
          [3,7],
          [3,6],
        ],

        [

          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [-1, 0],
          [-1, 1],
          [-2, 0],
          [-2, 1],
          [-3, 0],
          [-3, 1],
          [-4, 0],
          [-4, 1],
          [-3, 2],
          [-4,2],
          [-3, 3],
          [-4, 3],
          [2, 0],
          [2, 1],
          [3, 0],
          [3, 1],

        ],
        [
          [0, 0],
          [0, 1],
          [1, 0],
          [1, 1],
          [0, 2],
          [0, 3],
          [1, 2],
          [1, 3],
          [0, 4],
          [0, 5],
          [1, 4],
          [1, 5],
          [0, 6],
          [0, 7],
          [1, 6],
          [1, 7],
          [-1,0],
          [-1,1],
          [-2,0],
          [-2,1],
        ],
      ],
      super: [
        [
          [0, 0],
          [0, 1],
          [1, 1],
          [1, 0],
        ],
      ],
    };

    this.positionIndex = 0;
  }

  show() {
    for (let [dirX, dirY] of this.positions[this.type][this.positionIndex]) {
      if(dirY + this.y >= 0) {
        gameBoards.main[this.y + dirY][this.x + dirX] = this.index;
      }
    }
  }

  clear() {
    for (let [dirX, dirY] of this.positions[this.type][this.positionIndex]) {
      
      if( dirY + this.y >= 0) {
         gameBoards.main[this.y + dirY][this.x + dirX] = 0;
      }
      
     
    }
  }

  changePosition() {
    let numPosition = 4;
    if (this.type == "cub" || this.type == "super") {
      return;
    }

    if (this.type == "line") {
      numPosition = 2;
    }

    let nextPosition = (this.positionIndex + 1) % numPosition;
    if (this.y >= 2) {
      let canChange = this.positions[this.type][nextPosition].every(
        ([dirX, dirY]) => {
          let newX = this.x + dirX;
          let newY = this.y + dirY;

          if (
            newX < 0 ||
            newX >= gameBoards.main[0].length ||
            newY < 0 ||
            newY >= gameBoards.main.length
          ) {
            return false;
          }

          let isOldPosition = this.positions[this.type][
            this.positionIndex
          ].some(
            ([oldDx, oldDy]) =>
              this.x + oldDx === newX && this.y + oldDy === newY,
          );

          return gameBoards.main[newY][newX] === 0 || isOldPosition;
        },
      );

      if (canChange) {
        this.clear();
        this.positionIndex = nextPosition;
        this.show();
      }
    }
  }

  move() {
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

    this.canMove = true;

    for (let [dirX, dirY] of this.positions[this.type][this.positionIndex]) {
      let newX = this.x + dirX;
      let newY = this.y + dirY + 1;

      if (
        newY >= gameBoards.main.length ||
        newX < 0 ||
        newX >= gameBoards.main[0].length
      ) {
        if (this.type == "super") {
          elementData.previousY = this.y;
        }
        this.canMove = false;
        break;
      }

      if (newY < 0) {
        continue;
      }

      let isOwnCell = this.positions[this.type][this.positionIndex].some(
        ([ownDx, ownDy]) => this.x + ownDx === newX && this.y + ownDy === newY,
      );

      if (!isOwnCell && gameBoards.main[newY][newX] !== 0) {
        if (this.type == "super") {
          elementData.previousY = this.y;
        }
        this.canMove = false;
        break;
      }
    }

    if (!this.canMove) {
      gameState.isNextElTime = true;
      let newElement = new Element(
        gameSetings.startX,
        gameSetings.startY,
        this.type,
        gameSetings.elIndex,
      );
      if (this.y <= 1) {
        gameState.isEnd = true;
      }

      this.count++;
      elementData.elementsArr.splice(elementData.element, 1, newElement);
    }

    if (this.canMove) {
      this.clear();
      this.y++;
      this.show();
    }
  }

  canMoveLR(dx, dy) {
    for (let [dirX, dirY] of this.positions[this.type][this.positionIndex]) {
      let newX = this.x + dirX + dx;
      let newY = this.y + dirY + dy;

      if (this.type == "super") {
        if (newX < 0) {
          gameBoards.main[newY][this.x] = 0;
          gameBoards.main[newY][this.x + 1] = 0;
          gameBoards.main[newY + 1][this.x] = 0;
          gameBoards.main[newY + 1][this.x + 1] = 0;
          this.x = gameBoards.main[0].length - 2;
        } else if (newX > gameBoards.main[0].length - 1) {
          gameBoards.main[newY][this.x] = 0;
          gameBoards.main[newY][this.x + 1] = 0;
          gameBoards.main[newY + 1][this.x] = 0;
          gameBoards.main[newY + 1][this.x + 1] = 0;

          this.x = gameBoards.main[0][0];
        }
      } else if (
        newX < 0 ||
        newX >= gameBoards.main[0].length ||
        newY >= gameBoards.main.length ||
        newY < 1
      ) {
        return false;
      }

      let isOwnCell = this.positions[this.type][this.positionIndex].some(
        ([ownDx, ownDy]) => this.x + ownDx === newX && this.y + ownDy === newY,
      );

      if (!isOwnCell && gameBoards.main[newY][newX] !== 0) {
        return false;
      }
    }

    return true;
  }

  left() {
    if (this.canMoveLR(-2, 0)) {
      this.clear();
      this.x -= 2;
      this.show();
    }
  }

  right() {
    if (this.canMoveLR(2, 0)) {
      this.clear();
      this.x += 2;
      this.show();
    }
  }

  down() {
    this.move()
  }
}
