/* The home's interactions: the hero steps, the demo's two buttons, the phone CTA bar and Escape
   in the menu. The page is complete without this file: it only turns text into controls. */
const PRUEBA = "https://app.pretor.ar/prueba";

const boton = (el) => {
  const nuevo = document.createElement("button");
  nuevo.type = "button";
  nuevo.className = el.className;
  nuevo.textContent = el.textContent;
  el.replaceWith(nuevo);
  return nuevo;
};

/* ---- Hero: each step shows its own picture ------------------- */
const encargo = document.querySelector(".encargo");
const pasos = [...document.querySelectorAll(".hero__flow-steps li")];
const botones = pasos.map((li) => boton(li.querySelector("b")));
let recorrido;

const mostrar = (paso) => {
  encargo.dataset.paso = paso + 1;
  pasos.forEach((li, i) => li.classList.toggle("is-active", i === paso));
  botones.forEach((b, i) => b.setAttribute("aria-pressed", i === paso));
};

botones.forEach((b, i) =>
  b.addEventListener("click", () => {
    clearInterval(recorrido);
    mostrar(i);
  }),
);
mostrar(pasos.length - 1);

/* One pass when the panel comes into view, under five seconds, so it needs no pause control. */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver(
    ([entrada]) => {
      if (!entrada.isIntersecting) return;
      io.disconnect();
      let paso = 0;
      mostrar(paso);
      recorrido = setInterval(() => {
        mostrar(++paso);
        if (paso === pasos.length - 1) clearInterval(recorrido);
      }, 1400);
    },
    { threshold: 0.6 },
  );
  io.observe(encargo);
}

/* ---- Demo: the two buttons answer ---------------------------- */
const respuesta = document.createElement("div");
respuesta.className = "demo__respuesta";
respuesta.setAttribute("role", "status");
document.querySelector(".demo__scroll").append(respuesta);

const RESPUESTAS = [
  `<p class="demo__sys">correo → enviado con su aprobación ✓</p>`,
  `<div class="demo__msg demo__msg--in"><p>Queda en borrador. Nada sale del estudio sin su aprobación.</p></div>`,
];
const opciones = [...document.querySelectorAll(".demo__btn")].map(boton);
opciones.forEach((b, i) =>
  b.addEventListener("click", () => {
    opciones.forEach((otro) => otro.setAttribute("aria-pressed", otro === b));
    respuesta.innerHTML = `${RESPUESTAS[i]}<a class="btn btn--primary" href="${PRUEBA}">Probar sin cuenta</a>`;
  }),
);

/* ---- Phone: the trial stays at hand between the hero and the end --- */
const barra = document.querySelector(".barra");
const visibles = new Set();
const io = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas)
    visibles[isIntersecting ? "add" : "delete"](target);
  barra.hidden = visibles.size > 0;
});
for (const el of document.querySelectorAll(".hero, #contacto, .footer")) io.observe(el);

/* ---- Menu: Escape closes it ---------------------------------- */
const menu = document.querySelector("[data-toggle]");
addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || menu.getAttribute("aria-expanded") !== "true") return;
  menu.click();
  menu.focus();
});
