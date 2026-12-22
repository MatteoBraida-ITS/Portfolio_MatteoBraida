import gsap from "gsap";

const FERMO = window.matchMedia("(prefers-reduced-motion: reduce)");

export function attivaProgetti() {
  const schede = [...document.querySelectorAll(".scheda")];
  const pannelli = schede.map((scheda) =>
    document.getElementById(scheda.getAttribute("aria-controls")),
  );

  function apri(scelta) {
    if (schede[scelta].getAttribute("aria-selected") === "true") return;

    schede.forEach((scheda, i) => {
      scheda.setAttribute("aria-selected", String(i === scelta));
      scheda.tabIndex = i === scelta ? 0 : -1;
      pannelli[i].classList.toggle("aperto", i === scelta);
    });

    if (FERMO.matches) return;
    gsap.fromTo(
      pannelli[scelta].querySelectorAll(".matrice .pixel"),
      { scale: 0 },
      {
        scale: 1,
        duration: 0.2,
        ease: "steps(3)",
        stagger: { amount: 0.4 },
        clearProps: "transform",
        overwrite: true,
      },
    );
  }

  schede.forEach((scheda, i) => {
    scheda.addEventListener("click", () => apri(i));
    scheda.addEventListener("keydown", (e) => {
      const ultima = schede.length - 1;
      const mete = {
        ArrowRight: i === ultima ? 0 : i + 1,
        ArrowLeft: i === 0 ? ultima : i - 1,
        Home: 0,
        End: ultima,
      };
      if (!(e.key in mete)) return;
      e.preventDefault();
      schede[mete[e.key]].focus();
      apri(mete[e.key]);
    });
  });
}
