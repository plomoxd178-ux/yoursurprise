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

let noClicks = 0;
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const titulo = document.getElementById("titulo");
const mensajeFinal = document.getElementById("mensajeFinal");

yesBtn.addEventListener("click", () => {
  titulo.textContent = "I knew you'd say yes";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  mensajeFinal.style.display = "block";
  mensajeFinal.innerHTML = "Open your gift, baby.💙";
  mensajeFinal.onclick = function() {
    window.location.href = "gift.html";
  }
});

noBtn.addEventListener("click", () => {
  noClicks++;
  if (noClicks === 1) {
    titulo.textContent = "Don't you love me?";
    yesBtn.style.transform = "scale(1.2)";
  } else if (noClicks === 2) {
    titulo.textContent = "Don't you lie?";
    yesBtn.style.transform = "scale(1.4)";
  } else if (noClicks >= 3) {
    titulo.textContent = "I think you're pressing it wrong, so now it's better";
    noBtn.style.display = "none";
    yesBtn.style.transform = "scale(2)";
    yesBtn.style.position = "absolute";
    yesBtn.style.top = "50%";
    yesBtn.style.left = "50%";
    yesBtn.style.transform += " translate(-50%, -50%)";
  }
});