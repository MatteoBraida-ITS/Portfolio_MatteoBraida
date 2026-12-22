import gsap from "gsap";

const TRATTINI = 8;
const PARTENZA = 14;
const ARRIVO = 34;
const SU_BLU = ".contatti, nav a:last-child, .schede, .icona, .barra, .bottone, .logo, .reset, .riga + .riga";

export function attivaClick() {
  function scoppia(e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const scoppio = document.createElement("div");
    scoppio.className = "scoppio";
    scoppio.classList.toggle("chiaro", Boolean(e.target.closest?.(SU_BLU)));
    scoppio.setAttribute("aria-hidden", "true");
    scoppio.style.left = `${e.clientX}px`;
    scoppio.style.top = `${e.clientY}px`;

    const trattini = Array.from({ length: TRATTINI }, (_, i) => {
      const raggio = document.createElement("i");
      raggio.style.transform = `rotate(${(360 / TRATTINI) * i}deg)`;
      const trattino = document.createElement("b");
      raggio.append(trattino);
      scoppio.append(raggio);
      return trattino;
    });
    document.body.append(scoppio);

    gsap
      .timeline({ onComplete: () => scoppio.remove() })
      .fromTo(
        trattini,
        { y: -PARTENZA, scaleY: 0.4 },
        { y: -ARRIVO, scaleY: 1, duration: 0.3, ease: "steps(5)" },
      )
      .to(trattini, { scaleY: 0, duration: 0.15, ease: "steps(3)" });
  }

  window.addEventListener("pointerdown", scoppia);
  return () => window.removeEventListener("pointerdown", scoppia);
}
