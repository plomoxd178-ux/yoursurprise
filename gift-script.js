function crearFlor() {
  const lluvia = document.querySelector(".lluvia");
  const flor = document.createElement("div");
  flor.classList.add("petalo");
  flor.innerText = "🌸";
  flor.style.left = Math.random() * window.innerWidth + "px";
  flor.style.animationDuration = (Math.random() * 3 + 2) + "s";
  lluvia.appendChild(flor);
  setTimeout(() => { flor.remove(); }, 5000);
}
setInterval(crearFlor, 300);

const giftImage = document.getElementById("giftImage");
const cartasContainer = document.getElementById("cartasContainer");

giftImage.addEventListener("click", () => {
  giftImage.style.display = "none";
  cartasContainer.style.display = "flex";
});

function abrirCarta(num) {
  window.location.href = `carta${num}.html`;
}