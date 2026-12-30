const selectMark = document.getElementById("selectMark");
const root = document.getElementById("root");
const wrap = document.querySelector(".wrap");
const scoreSignPlayer = document.getElementById("playerScore");
const scoreSignCom = document.getElementById("comScore");
const actionBtn = document.querySelector(".action-btn");
const resetBtn = document.getElementById("resetBtn");

const winningPattern = [
    // Horizontal
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    // Vertikal
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    // Diagonal
    [0, 4, 8],
    [2, 4, 6],
];

let playerScore = 0;
let comScore = 0;
let playerMark, enemyMark, turn;
let active = false;
const box = Array(9).fill("");


function startGame(mark) {
    playerMark = mark;
    enemyMark = playerMark === "X" ? "O" : "X";
    active = true;
    root.style.display = "grid";
    box.forEach((_, index) => {
        const cell = document.createElement("div");
        cell.setAttribute("cell-index", index);
        cell.classList.add("cell");
        root.append(cell);
    });

    turn = Math.random() < 0.5 ? playerMark : enemyMark;
    console.log(turn);
    if (turn === enemyMark) setTimeout(enemyMove, 500);
}

root.addEventListener("click", (e) => {
    const box = e.target.closest("[cell-index]");
    if (!box || turn !== playerMark) return;
    setMark(Number(box.getAttribute("cell-index")));
    console.log("hello");
});

function enemyMove() {
    const emptyBox = [];

    box.forEach((item, index) => {
        if (item === "") emptyBox.push(index);
    });

    const random = Math.floor(Math.random() * emptyBox.length);
    setMark(emptyBox[random]);
}

function setMark(index) {
    if (!active || box[index] !== "") return;

    box[index] = turn;
    root.querySelector(`[cell-index="${index}"]`).textContent = turn;

    const win = winningPattern.some(
        ([a, b, c]) => box[a] === turn && box[b] === turn && box[c] === turn,
    );

    const draw = !box.includes("");

    if (win) {
        active = false;
        if (turn === playerMark) {
            playerScore++;
            console.log("player win");
            console.log(playerScore);
            endGame();
        } else {
            comScore++;
            console.log("com win");
            console.log(comScore);
            endGame();
        }
        return;
    } else if (draw) {
        endGame()
        console.log("tie");
    }

    turn = turn === playerMark ? enemyMark : playerMark;
    if (turn === enemyMark) setTimeout(enemyMove, 500);
}

function endGame() {
    active = false;
    actionBtn.style.display = "flex";
    scoreSignPlayer.textContent = playerScore;
    scoreSignCom.textContent = comScore;
}

function resetGame() {
    box.fill("");
    root.innerHTML = "";
    root.style.display = "none";
    actionBtn.style.display = "none";
    wrap.style.display = "";
}

resetBtn.addEventListener("click", resetGame);

selectMark.addEventListener("click", (e) => {
    const selectBtn = e.target.closest("button");
    if (!selectBtn) return;
    const mark = selectBtn.getAttribute("data-mark");
    wrap.style.display = "none";
    startGame(mark);
});