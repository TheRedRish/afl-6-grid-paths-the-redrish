const gridElement = document.getElementById("grid");

const walls = [
    [4, 1],
    [10, 1],
    [2, 2],
    [6, 2],
    [3, 3],
    [8, 3],
    [12, 3],
    [5, 4]
];

function generateGrid(x, y, walls) {
    const wallSet = new Set(walls.map(([x, y]) => `${x},${y}`));

    gridElement.style.gridTemplateColumns = `repeat(${x}, 1fr)`;
    gridElement.style.gridTemplateRows = `repeat(${y}, 1fr)`;

    const grid = []
    for (let i = 1; i <= y; i++) {
        const row = [];
        for (let j = 1; j <= x; j++) {
            const cellElement = document.createElement("div");
            const cell = { element: cellElement, value: 0 };
            cellElement.classList.add("cell");
            if (wallSet.has(`${j},${i}`)) {
                cellElement.classList.add("wall");
                cell.isWall = true;
            }
            gridElement.appendChild(cellElement);
            row.push(cell);
        }
        grid.push(row);
    }
    return grid
}

const solveButton = document.getElementById("solve");

const sleep = (time) => new Promise(resolve => setTimeout(resolve, time));

solveButton.addEventListener("click", async () => {
    for (let i = baseGrid.length - 1; i >= 0; i--) {
        for (let j = baseGrid[i].length - 1; j >= 0; j--) {
            const cell = baseGrid[i][j];

            if (cell.isWall) continue;
            if (i === baseGrid.length - 1 && j === baseGrid[i].length - 1) {
                await updateCellValue(cell, 1);
                continue;
            }
            if (i === baseGrid.length - 1) {
                await updateCellValue(cell, baseGrid[i][j + 1].value);
                continue;
            }
            if (j === baseGrid[i].length - 1) {
                await updateCellValue(cell, baseGrid[i + 1][j].value);
                continue;
            }

            await updateCellValue(cell, (baseGrid[i + 1][j].value + baseGrid[i][j + 1].value));
        }
    }
    console.log(baseGrid);
});

async function updateCellValue(cell, value) {
    cell.value = value;
    cell.element.textContent = value;

    await sleep(100);
}

let baseGrid = generateGrid(12, 5, walls);