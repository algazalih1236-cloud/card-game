const pairs = [
  {
    "id": 1,
    "question": "Apa kepanjangan dari HTML?",
    "answer": "HyperText Markup Language"
  },
  {
    "id": 2,
    "question": "Apa fungsi utama CSS?",
    "answer": "Mengatur tampilan halaman web"
  },
  {
    "id": 3,
    "question": "Apa fungsi JavaScript?",
    "answer": "Membuat halaman web interaktif"
  },
  {
    "id": 4,
    "question": "Tag HTML untuk judul terbesar?",
    "answer": "<h1>"
  },
  {
    "id": 5,
    "question": "Tag untuk membuat paragraf?",
    "answer": "<p>"
  },
  {
    "id": 6,
    "question": "Tag untuk membuat tautan?",
    "answer": "<a>"
  },
  {
    "id": 7,
    "question": "Atribut untuk alamat tautan?",
    "answer": "href"
  },
  {
    "id": 8,
    "question": "Tag untuk menampilkan gambar?",
    "answer": "<img>"
  },
  {
    "id": 9,
    "question": "Atribut gambar untuk lokasi file?",
    "answer": "src"
  },
  {
    "id": 10,
    "question": "Tag untuk membuat daftar berurutan?",
    "answer": "<ol>"
  },
  {
    "id": 11,
    "question": "Tag untuk membuat daftar tidak berurutan?",
    "answer": "<ul>"
  },
  {
    "id": 12,
    "question": "Tag untuk membuat baris tabel?",
    "answer": "<tr>"
  },
  {
    "id": 13,
    "question": "Tag untuk membuat sel tabel?",
    "answer": "<td>"
  },
  {
    "id": 14,
    "question": "Properti CSS untuk warna teks?",
    "answer": "color"
  },
  {
    "id": 15,
    "question": "Properti CSS untuk warna latar?",
    "answer": "background-color"
  },
  {
    "id": 16,
    "question": "Properti CSS untuk ukuran teks?",
    "answer": "font-size"
  },
  {
    "id": 17,
    "question": "Properti CSS untuk jarak luar?",
    "answer": "margin"
  },
  {
    "id": 18,
    "question": "Properti CSS untuk jarak dalam?",
    "answer": "padding"
  },
  {
    "id": 19,
    "question": "Properti CSS untuk mengatur jenis huruf?",
    "answer": "font-family"
  },
  {
    "id": 20,
    "question": "Properti CSS untuk membuat sudut membulat?",
    "answer": "border-radius"
  },
  {
    "id": 21,
    "question": "Properti CSS untuk mengatur tata letak fleksibel?",
    "answer": "display: flex"
  },
  {
    "id": 22,
    "question": "Simbol JavaScript untuk komentar satu baris?",
    "answer": "//"
  },
  {
    "id": 23,
    "question": "Kata kunci untuk membuat variabel yang bisa diubah?",
    "answer": "let"
  },
  {
    "id": 24,
    "question": "Kata kunci untuk membuat konstanta?",
    "answer": "const"
  },
  {
    "id": 25,
    "question": "Fungsi untuk menampilkan pesan di konsol?",
    "answer": "console.log()"
  },
  {
    "id": 26,
    "question": "Operator untuk penjumlahan?",
    "answer": "+"
  },
  {
    "id": 27,
    "question": "Operator untuk membandingkan nilai dan tipe?",
    "answer": "==="
  },
  {
    "id": 28,
    "question": "Struktur untuk menjalankan kondisi?",
    "answer": "if"
  },
  {
    "id": 29,
    "question": "Perintah untuk mengulang selama kondisi benar?",
    "answer": "while"
  },
  {
    "id": 30,
    "question": "Perintah untuk mengulang dengan penghitung?",
    "answer": "for"
  },
  {
    "id": 31,
    "question": "Tempat menyimpan banyak nilai dalam satu variabel?",
    "answer": "Array"
  },
  {
    "id": 32,
    "question": "Objek JavaScript ditulis dengan tanda?",
    "answer": "{ }"
  },
  {
    "id": 33,
    "question": "Cara mengambil elemen berdasarkan ID?",
    "answer": "getElementById()"
  },
  {
    "id": 34,
    "question": "Event saat elemen diklik?",
    "answer": "click"
  },
  {
    "id": 35,
    "question": "Metode untuk mengubah teks elemen?",
    "answer": "textContent"
  },
  {
    "id": 36,
    "question": "Apa kepanjangan dari CPU?",
    "answer": "Central Processing Unit"
  },
  {
    "id": 37,
    "question": "Perangkat untuk memasukkan teks?",
    "answer": "Keyboard"
  },
  {
    "id": 38,
    "question": "Perangkat untuk menampilkan gambar dari komputer?",
    "answer": "Monitor"
  },
  {
    "id": 39,
    "question": "Perangkat untuk menggerakkan pointer?",
    "answer": "Mouse"
  },
  {
    "id": 40,
    "question": "Tempat penyimpanan sementara saat komputer bekerja?",
    "answer": "RAM"
  },
  {
    "id": 41,
    "question": "Penyimpanan permanen berbasis memori flash?",
    "answer": "SSD"
  },
  {
    "id": 42,
    "question": "Jaringan komputer dalam area terbatas?",
    "answer": "LAN"
  },
  {
    "id": 43,
    "question": "Kepanjangan dari URL?",
    "answer": "Uniform Resource Locator"
  },
  {
    "id": 44,
    "question": "Aplikasi untuk membuka halaman web?",
    "answer": "Browser"
  },
  {
    "id": 45,
    "question": "Contoh browser buatan Google?",
    "answer": "Google Chrome"
  },
  {
    "id": 46,
    "question": "Apa fungsi mesin pencari?",
    "answer": "Mencari informasi di internet"
  },
  {
    "id": 47,
    "question": "Apa arti password yang kuat?",
    "answer": "Kata sandi sulit ditebak"
  },
  {
    "id": 48,
    "question": "Apa fungsi antivirus?",
    "answer": "Mendeteksi dan menangani malware"
  },
  {
    "id": 49,
    "question": "Apa kepanjangan dari Wi-Fi?",
    "answer": "Teknologi jaringan nirkabel"
  },
  {
    "id": 50,
    "question": "Apa fungsi database?",
    "answer": "Menyimpan dan mengelola data"
  }
];

// Folder foto kartu. File: assets/images/foto-01.jpg ... foto-50.jpg (nomor = id pasangan)
const IMAGE_FOLDER = 'assets/images/';
const imageFor = id => `${IMAGE_FOLDER}foto-${String(id).padStart(2, '0')}.jpg`;

const home = document.getElementById('home');
const game = document.getElementById('game');
const result = document.getElementById('result');
const board = document.getElementById('board');
const scoreEl = document.getElementById('score');
const matchedEl = document.getElementById('matched');
const movesEl = document.getElementById('moves');
const timerEl = document.getElementById('timer');
const feedback = document.getElementById('feedback');

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 0;
let matchedPairs = 0;
let moves = 0;
let seconds = 0;
let timerInterval = null;
let started = false;

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(total) {
  const min = String(Math.floor(total / 60)).padStart(2, '0');
  const sec = String(total % 60).padStart(2, '0');
  return `${min}:${sec}`;
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    seconds++;
    timerEl.textContent = formatTime(seconds);
  }, 1000);
}

function startGame() {
  home.classList.add('hidden');
  result.classList.add('hidden');
  game.classList.remove('hidden');
  score = 0; matchedPairs = 0; moves = 0; seconds = 0;
  firstCard = null; secondCard = null; lockBoard = false; started = true;
  scoreEl.textContent = score;
  matchedEl.textContent = `0/${pairs.length}`;
  movesEl.textContent = moves;
  timerEl.textContent = '00:00';
  feedback.textContent = 'Pilih dua kartu untuk mencari pasangan.';
  feedback.className = '';
  createBoard();
  startTimer();
}

function createBoard() {
  board.innerHTML = '';
  const deck = [];
  pairs.forEach(pair => {
    deck.push({pairId: pair.id, type: 'question', text: pair.question, image: imageFor(pair.id)});
    deck.push({pairId: pair.id, type: 'answer', text: pair.answer, image: imageFor(pair.id)});
  });
  shuffle(deck).forEach((item, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `card ${item.type}`;
    card.dataset.pair = item.pairId;
    card.dataset.type = item.type;
    card.setAttribute('aria-label', `Kartu tertutup nomor ${index + 1}`);
    card.innerHTML = `
      <span class="card-inner">
        <span class="card-face card-back">?</span>
        <span class="card-face card-front"></span>
      </span>`;
    const front = card.querySelector('.card-front');
    const img = document.createElement('img');
    img.className = 'card-photo';
    img.src = item.image;
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove()); // tanpa foto, kartu tetap berisi teks
    const label = document.createElement('span');
    label.className = 'card-text';
    label.textContent = item.text;
    front.append(img, label);
    card.addEventListener('click', () => flipCard(card, item));
    board.appendChild(card);
  });
}

function flipCard(card, item) {
  if (lockBoard || card.classList.contains('flipped') || card.classList.contains('matched')) return;
  card.classList.add('flipped');
  card.setAttribute('aria-label', item.text);
  if (!firstCard) {
    firstCard = {card, item};
    return;
  }
  secondCard = {card, item};
  moves++;
  movesEl.textContent = moves;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.item.pairId === secondCard.item.pairId &&
                  firstCard.item.type !== secondCard.item.type;
  if (isMatch) {
    firstCard.card.classList.add('matched');
    secondCard.card.classList.add('matched');
    score += 10;
    matchedPairs++;
    scoreEl.textContent = score;
    matchedEl.textContent = `${matchedPairs}/${pairs.length}`;
    feedback.textContent = 'Benar! Kamu menemukan pasangan yang cocok.';
    feedback.className = 'good';
    resetTurn();
    if (matchedPairs === pairs.length) finishGame();
  } else {
    lockBoard = true;
    feedback.textContent = 'Belum cocok. Coba ingat posisi kartunya!';
    feedback.className = 'bad';
    setTimeout(() => {
      firstCard.card.classList.remove('flipped');
      secondCard.card.classList.remove('flipped');
      firstCard.card.setAttribute('aria-label', 'Kartu tertutup');
      secondCard.card.setAttribute('aria-label', 'Kartu tertutup');
      resetTurn();
    }, 900);
  }
}

function resetTurn() {
  [firstCard, secondCard] = [null, null];
  lockBoard = false;
}

function finishGame() {
  clearInterval(timerInterval);
  game.classList.add('hidden');
  result.classList.remove('hidden');
  document.getElementById('finalScore').textContent = score;
  document.getElementById('finalMatched').textContent = matchedPairs;
  document.getElementById('finalMoves').textContent = moves;
  document.getElementById('finalTime').textContent = formatTime(seconds);
  document.getElementById('resultText').textContent =
    `Kamu berhasil mencocokkan ${matchedPairs} pasangan dalam ${moves} percobaan. Terus tingkatkan pengetahuanmu!`;
}

document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', startGame);
document.getElementById('playAgainBtn').addEventListener('click', startGame);
