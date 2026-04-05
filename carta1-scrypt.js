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

const volverBtn = document.getElementById("volverBtn");
volverBtn.addEventListener("click", () => {
  window.location.href = "gift.html";
});