const ALL_ITEMS = [
  { text: "Nag-cut ng klase", emoji: "✂️" },
  { text: "Nangupit sa wallet o tindahan", emoji: "👛" },
  { text: "Nanabunot ng classmate", emoji: "💢" },
  { text: "Sumagot sa magulang", emoji: "😠" },
  { text: "Nagdadabog pag uutusan", emoji: "😤" },
  { text: "Nagbibingibingihan pag inuutusan", emoji: "🙉" },
  { text: "Nagbad words sa harap ng lahat", emoji: "🤬" },
  { text: "Nagsisinungaling sa magulang", emoji: "🤥" },
  { text: "Di nagbayad sa jeep 1-2-3", emoji: "🚍" },
  { text: "Tumakbo pagkatapos kumatok (toktok-takas!)", emoji: "🚪" },
  { text: "Nag-cheat sa pagsusulit/exam", emoji: "📝" },
  { text: "Nagpanggap na may sakit", emoji: "🤒" },
  { text: "Nagtago ng report card / pineke", emoji: "📄" },
  { text: "Sinisi ang kapatid sa kasalanan", emoji: "👉" },
  { text: "Kumain ng pagkain na nakatago", emoji: "🍫" },
];

let boardState = Array(9).fill(false);
let hasWon = false;

function shuffle(array) {
  let currentIndex = array.length,  randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex > 0) {

    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
}

function initGame() {
  const boardEl = document.getElementById('bingo-board');
  boardEl.innerHTML = '';
  boardState = Array(9).fill(false);
  hasWon = false;
  
  // Pick 9 random items
  const shuffledItems = shuffle([...ALL_ITEMS]).slice(0, 9);
  
  shuffledItems.forEach((item, index) => {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.index = index;
    
    // Background content wrapper
    const content = document.createElement('div');
    content.className = 'cell-content-wrapper';
    content.style.display = 'flex';
    content.style.flexDirection = 'column';
    content.style.alignItems = 'center';
    
    // Number, emoji, text
    content.innerHTML = `
      <div class="cell-num">${index + 1}</div>
      <div class="cell-emoji">${item.emoji}</div>
      <div class="cell-text">${item.text}</div>
    `;
    
    // Guilty overlay
    const overlay = document.createElement('div');
    overlay.className = 'guilty-overlay';
    // Decide icon based on the item emoji perhaps? Or just scissors as requested
    // Let's use the item's emoji but dimmed for flavor, or just the word
    overlay.innerHTML = `
      <div class="guilty-emoji">✂️</div>
      <div class="guilty-text">GUILTY!</div>
    `;
    
    cell.appendChild(content);
    cell.appendChild(overlay);
    
    cell.addEventListener('click', () => handleCellClick(cell, index));
    
    boardEl.appendChild(cell);
  });

  document.getElementById('bingo-modal').classList.add('hidden');
}

function handleCellClick(cellEl, index) {
  if (hasWon) return; // Stop if already won until restarted

  boardState[index] = !boardState[index]; // Toggle
  
  if (boardState[index]) {
    cellEl.classList.add('guilty');
  } else {
    cellEl.classList.remove('guilty');
  }

  checkBingo();
}

function checkBingo() {
  const guiltyCount = boardState.filter(Boolean).length;
  if (guiltyCount >= 7) {
    hasWon = true;
    setTimeout(() => {
      document.getElementById('bingo-modal').classList.remove('hidden');
    }, 400); // Wait for guilty animation to finish
  }
}

document.getElementById('restart-btn').addEventListener('click', initGame);

// Start game on load
document.addEventListener('DOMContentLoaded', initGame);
