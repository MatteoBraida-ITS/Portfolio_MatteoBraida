import { ScrollTrigger } from "gsap/ScrollTrigger";

const ATTESA = 100;
const affiancate = window.matchMedia("(min-width: 1200px)");

function imposta(card, aperta) {
  card.classList.toggle("aperto", aperta);
  card.querySelector("h3 button").setAttribute("aria-expanded", String(aperta));
}

export function attivaProgetti() {
  const card = [...document.querySelectorAll(".progetto")];
  let timer;

  function apri(scelta) {
    clearTimeout(timer);
    card.forEach((c) => imposta(c, c === scelta));
  }

  card.forEach((c) => {
    c.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse" || !affiancate.matches) return;
      timer = setTimeout(() => apri(c), ATTESA);
    });
    c.addEventListener("pointerleave", () => clearTimeout(timer));

    c.addEventListener("click", (e) => {
      if (affiancate.matches) return apri(c);
      const aperta = c.classList.contains("aperto");
      if (!aperta || e.target.closest("h3 button")) imposta(c, !aperta);
    });

    c.addEventListener("transitionend", (e) => {
      if (e.propertyName === "grid-template-rows") ScrollTrigger.refresh();
    });
  });

  affiancate.addEventListener("change", (e) => {
    if (e.matches)
      apri(card.find((c) => c.classList.contains("aperto")) ?? card[0]);
  });
}
