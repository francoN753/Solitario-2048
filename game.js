const maxCardsPerColumn = 8;
let columns = [[], [], [], []];
let score = 0;
let currentCardValue = 2;
const cardValues = [2, 4, 8, 16, 32];

const boardEl = document.getElementById('board');
const columnsEl = document.querySelectorAll('.column');
const currentCardEl = document.getElementById('current-card');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

function initGame() {
    columns = [[], [], [], []];
    score = 0;
    updateScore(0);
    generateNewCard();
    renderBoard();
}

function generateNewCard() {
    currentCardValue = cardValues[Math.floor(Math.random() * cardValues.length)];
    currentCardEl.textContent = currentCardValue;
    currentCardEl.setAttribute('data-value', currentCardValue);
}

function processDrop(colIndex) {
    let col = columns[colIndex];

    if (col.length >= maxCardsPerColumn) {
        alert("¡Columna llena! Fin del juego.");
        return;
    }

    // Insertar carta
    col.push(currentCardValue);
    
    // Lógica recursiva de fusión
    mergeCards(colIndex);
    
    // Validar efecto especial 2048
    if (col.includes(2048)) {
        columns[colIndex] = []; // Limpiar columna
        updateScore(2048);
    }

    renderBoard();
    generateNewCard();
}

function mergeCards(colIndex) {
    let col = columns[colIndex];
    if (col.length < 2) return;

    let topCard = col[col.length - 1];
    let secondCard = col[col.length - 2];

    if (topCard === secondCard) {
        col.pop(); // Remover la superior
        col.pop(); // Remover la inferior
        let mergedValue = topCard * 2;
        col.push(mergedValue);
        updateScore(mergedValue);
        
        // Llamada recursiva para reacciones en cadena
        mergeCards(colIndex);
    }
}

function renderBoard() {
    columnsEl.forEach((colEl, index) => {
        colEl.innerHTML = ''; // Limpiar visualmente
        columns[index].forEach(val => {
            const card = document.createElement('div');
            card.className = 'card';
            card.textContent = val;
            card.setAttribute('data-value', val);
            colEl.appendChild(card);
        });
    });
}

function updateScore(points) {
    score += points;
    scoreEl.textContent = score;
}

// Listeners
columnsEl.forEach((colEl, index) => {
    colEl.addEventListener('click', () => processDrop(index));
});
restartBtn.addEventListener('click', initGame);

// Iniciar
initGame();