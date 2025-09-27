const game = document.getElementById("game");
const statusText = document.getElementById("status");
const width = 10;
const height = 10;
const bombCount = 15;
let cells = [];
let gameOver = false;

function createBoard() {
  const bombArray = Array(bombCount).fill("💣");
  const emptyArray = Array(width * height - bombCount).fill("safe");
  const gameArray = [...bombArray, ...emptyArray].sort(() => Math.random() - 0.5);

  for (let i = 0; i < width * height; i++) {
    const cell = document.createElement("div");
    cell.setAttribute("id", i);
    cell.classList.add("cell");
    cell.dataset.type = gameArray[i];
    game.appendChild(cell);
    cells.push(cell);

    cell.addEventListener("click", () => revealCell(cell));
    cell.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      toggleFlag(cell);
    });
  }

  for (let i = 0; i < cells.length; i++) {
    let total = 0;
    const isLeft = i % width === 0;
    const isRight = i % width === width - 1;

    if (cells[i].dataset.type === "safe") {
      [-1, 1, -width, width, -width - 1, -width + 1, width - 1, width + 1].forEach(offset => {
        const neighbor = i + offset;
        if (
          neighbor >= 0 &&
          neighbor < width * height &&
          !(isLeft && [ -1, -width - 1, width - 1 ].includes(offset)) &&
          !(isRight && [ 1, -width + 1, width + 1 ].includes(offset)) &&
          cells[neighbor].dataset.type === "💣"
        ) {
          total++;
        }
      });
      cells[i].dataset.count = total;
    }
  }
}

function revealCell(cell) {
  if (gameOver || cell.classList.contains("revealed")) return;

  cell.classList.add("revealed");

  if (cell.dataset.type === "💣") {
    cell.classList.add("bomb");
    statusText.textContent = "💥 Game Over!";
    gameOver = true;
    revealAllBombs();
    return;
  }

  const count = cell.dataset.count;
  if (count > 0) {
    cell.textContent = count;
  } else {
    revealAdjacent(cell);
  }
}

function revealAdjacent(cell) {
  const id = parseInt(cell.id);
  const isLeft = id % width === 0;
  const isRight = id % width === width - 1;

  [-1, 1, -width, width, -width - 1, -width + 1, width - 1, width + 1].forEach(offset => {
    const neighborId = id + offset;
    if (
      neighborId >= 0 &&
      neighborId < width * height &&
      !(isLeft && [ -1, -width - 1, width - 1 ].includes(offset)) &&
      !(isRight && [ 1, -width + 1, width + 1 ].includes(offset))
    ) {
      const neighbor = cells[neighborId];
      if (!neighbor.classList.contains("revealed") && neighbor.dataset.type !== "💣") {
        revealCell(neighbor);
      }
    }
  });
}

function toggleFlag(cell) {
  if (gameOver || cell.classList.contains("revealed")) return;
  cell.textContent = cell.textContent === "🚩" ? "" : "🚩";
}

function revealAllBombs() {
  cells.forEach(cell => {
    if (cell.dataset.type === "💣") {
      cell.classList.add("bomb");
      cell.textContent = "💣";
    }
  });
}

createBoard();