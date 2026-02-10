// Elementos
const envelope = document.getElementById("envelope");
const heartBtn = document.getElementById("heart");
const music = document.getElementById("music");
const heartsContainer = document.querySelector(".hearts-container");

let heartsRain = null;

// Click en el corazón
heartBtn.addEventListener("click", () => {
  envelope.classList.add("open");
  music.play();
  startHearts();
});

// Lluvia de corazones
function startHearts() {
  if (heartsRain) return; // evita duplicar la lluvia

  heartsRain = setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("floating-heart");
    heart.innerHTML = "❤️";

    // Posición aleatoria
    heart.style.left = Math.random() * 100 + "vw";

    // Tamaño
    const size = Math.random() * 25 + 15;
    heart.style.fontSize = size + "px";

    // Duración
    const duration = Math.random() * 4 + 4;
    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, duration * 1000);
  }, 180);
}
