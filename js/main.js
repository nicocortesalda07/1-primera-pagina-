const mensaje = document.getElementById("mensaje");
const btnSaludar = document.getElementById("btn-saludar");
const statSaludos = document.getElementById("stat-saludos");
const palabra = document.getElementById("palabra");

// ---------- Saludos con contador y confeti ----------
const saludos = [
  "¡Hola! Bienvenido a mi primera web.",
  "¡Qué bueno verte por aquí!",
  "Sigo aprendiendo cada día.",
  "¡Gracias por visitar mi página!",
  "Hecho con HTML, CSS y JavaScript.",
];

let clics = 0;

btnSaludar.addEventListener("click", () => {
  mensaje.textContent = saludos[clics % saludos.length];
  mensaje.classList.remove("pop");
  void mensaje.offsetWidth; // reinicia la animación
  mensaje.classList.add("pop");

  clics++;
  window.Efectos.contar(statSaludos, clics, 400);

  const caja = btnSaludar.getBoundingClientRect();
  window.Efectos.explosion(caja.left + caja.width / 2, caja.top + caja.height / 2);
});

// ---------- Palabra que cambia en el título ----------
const palabras = ["HTML.", "CSS.", "JavaScript.", "a programar."];
let indice = 0;

setInterval(() => {
  palabra.classList.add("sale");
  setTimeout(() => {
    indice = (indice + 1) % palabras.length;
    palabra.textContent = palabras[indice];
    palabra.classList.remove("sale");
  }, 350);
}, 2400);
