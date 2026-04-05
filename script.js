// Typing
const text = "Protecting systems. Breaking vulnerabilities.";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text[i];
    i++;
    setTimeout(type, 50);
  }
}
type();

// Terminal
const lines = [
  "> Initializing...",
  "> Scanning...",
  "> Threat Found ⚠",
  "> Fixing...",
  "> Secured ✔"
];

let j = 0;

function terminal() {
  if (j < lines.length) {
    document.getElementById("terminal").innerHTML += lines[j] + "<br>";
    j++;
    setTimeout(terminal, 1000);
  }
}
terminal();

// Matrix Effect
const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const chars = "01";
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array.from({length: columns}).fill(1);

function draw() {
  ctx.fillStyle = "rgba(0,0,0,0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00ffd5";
  ctx.font = fontSize + "px monospace";

  drops.forEach((y, i) => {
    const text = chars[Math.floor(Math.random()*chars.length)];
    ctx.fillText(text, i*fontSize, y*fontSize);

    if (y*fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  });
}

setInterval(draw, 33);

// WhatsApp
function contact() {
  window.open("https://wa.me/91XXXXXXXXXX", "_blank");
}