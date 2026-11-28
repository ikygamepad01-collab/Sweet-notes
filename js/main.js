const quotes = [
  '"Beberapa hal tetap terasa manis, bahkan saat hanya tinggal kenangan."',
  '"Warna pink dan stroberi selalu punya cara sendiri untuk menghadirkan kehangatan."',
  '"Disimpan pelan-pelan di sini agar tidak mudah hilang terbawa waktu."',
  '"Hal sederhana yang dulu sering bikin senyum, kini menjadi cerita tersendiri."'
];

let currentQuoteIndex = 0;

const quoteBox = document.getElementById("quote-box");
const btnQuote = document.getElementById("btn-quote");
const btnShower = document.getElementById("btn-shower");
const berryField = document.getElementById("berry-field");

btnQuote.addEventListener("click", () => {
  currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
  quoteBox.textContent = quotes[currentQuoteIndex];
});

function createDrop() {
  const symbols = ["🍓", "🌸", "🩷", "✨"];
  const drop = document.createElement("span");
  drop.className = "berry-drop";
  drop.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  drop.style.left = `${Math.random() * 100}vw`;
  drop.style.animationDuration = `${3.5 + Math.random() * 3.5}s`;
  berryField.appendChild(drop);

  setTimeout(() => {
    drop.remove();
  }, 7000);
}

btnShower.addEventListener("click", () => {
  for (let i = 0; i < 14; i++) {
    setTimeout(createDrop, i * 90);
  }
});

setInterval(createDrop, 950);
