let currentPlayer = 'X';
let board = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

const cells = document.querySelectorAll('.cell');
const message = document.querySelector('.message');
const restartBtn = document.querySelector('.restart');

const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (board[index] !== '' || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  checkWinner();

  if (gameActive) {
    switchPlayer();
  }
}

function checkWinner() {
  for (let combo of winningCombinations) {
    const [a, b, c] = combo;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      message.textContent = `🎉 Player ${board[a]} Wins!`;
      gameActive = false;
      return;
    }
  }

  if (!board.includes('')) {
    message.textContent = "😅 It's a Draw!";
    gameActive = false;
  }
}

function switchPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  message.textContent = `Player ${currentPlayer}'s Turn`;
}

function restartGame() {
  currentPlayer = 'X';
  board = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;

  message.textContent = "Player X's Turn";

  cells.forEach(cell => {
    cell.textContent = '';
  });
}

// Initial message
message.textContent = "Player X's Turn";

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);