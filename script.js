const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");

const friendModeBtn = document.getElementById("friendMode");
const aiModeBtn = document.getElementById("aiMode");

const scoreX = document.getElementById("scoreX");
const scoreO = document.getElementById("scoreO");

const playerXName = document.getElementById("playerXName");
const playerOName = document.getElementById("playerOName");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;
let gameMode = "friend";

let xScore = 0;
let oScore = 0;

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Select Game Mode

friendModeBtn.addEventListener("click", () => {
    setMode("friend");
});

aiModeBtn.addEventListener("click", () => {
    setMode("ai");
});

function setMode(mode) {
    gameMode = mode;

    friendModeBtn.classList.toggle(
        "active", mode === "friend"
    );

    aiModeBtn.classList.toggle(
        "active", mode === "ai"
    );

    playerXName.textContent = "Player X";
    playerOName.textContent =
        mode === "ai" ? "AI (O)" : "Player O";

    restartGame();
}

// Player Move

cells.forEach((cell, index) => {

    cell.addEventListener("click", () => {

        if (!gameActive || board[index] !== "") {
            return;
        }

        if (gameMode === "ai" && currentPlayer === "O") {
            return;
        }

        makeMove(index, currentPlayer);

        if (gameActive && gameMode === "ai") {
            currentPlayer = "O";
            statusText.textContent = "AI is thinking...";

            setTimeout(() => {
                if (!gameActive) return;

                const aiMove = findBestMove();

                if (aiMove !== -1) {
                    makeMove(aiMove, "O");
                }
            }, 500);
        }

    });

});

// Make a Move

function makeMove(index, player) {

    board[index] = player;

    cells[index].textContent = player;

    cells[index].classList.add(
        player === "X" ? "player-x" : "player-o"
    );

    checkWinner(player);
}

// Check Winner

function checkWinner(player) {

    for (let condition of winningConditions) {

        const [a, b, c] = condition;

        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === player
        ) {

            statusText.textContent =
                player === "X"
                ? "Player X Wins!"
                : gameMode === "ai"
                    ? "AI Wins!"
                    : "Player O Wins!";

            gameActive = false;

            if (player === "X") {
                xScore++;
                scoreX.textContent = xScore;
            } else {
                oScore++;
                scoreO.textContent = oScore;
            }

            return;
        }
    }

    if (!board.includes("")) {

        statusText.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = player === "X" ? "O" : "X";

    statusText.textContent =
        gameMode === "ai"
        ? currentPlayer === "X"
            ? "Your Turn (X)"
            : "AI's Turn (O)"
        : "Player " + currentPlayer + "'s Turn";
}

// AI - Minimax Algorithm

function findBestMove() {

    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {

        if (board[i] === "") {

            board[i] = "O";

            let score = minimax(board, 0, false);

            board[i] = "";

            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    return bestMove;
}

function minimax(currentBoard, depth, isMaximizing) {

    if (hasWon(currentBoard, "O")) return 10 - depth;

    if (hasWon(currentBoard, "X")) return depth - 10;

    if (!currentBoard.includes("")) return 0;

    if (isMaximizing) {

        let bestScore = -Infinity;

        for (let i = 0; i < 9; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = "O";

                let score = minimax(
                    currentBoard, depth + 1, false
                );

                currentBoard[i] = "";

                bestScore = Math.max(bestScore, score);
            }
        }

        return bestScore;

    } else {

        let bestScore = Infinity;

        for (let i = 0; i < 9; i++) {

            if (currentBoard[i] === "") {

                currentBoard[i] = "X";

                let score = minimax(
                    currentBoard, depth + 1, true
                );

                currentBoard[i] = "";

                bestScore = Math.min(bestScore, score);
            }
        }

        return bestScore;
    }
}

// Check Winning Condition for AI

function hasWon(currentBoard, player) {

    return winningConditions.some(condition => {

        return condition.every(index =>
            currentBoard[index] === player
        );

    });
}

// Restart Game

function restartGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    statusText.textContent =
        gameMode === "ai"
        ? "Your Turn (X)"
        : "Player X's Turn";

    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "player-x",
            "player-o"
        );

    });
}

restartButton.addEventListener("click", restartGame);