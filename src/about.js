import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

const FERMO = window.matchMedia("(prefers-reduced-motion: reduce)");
const TOCCO = window.matchMedia("(pointer: coarse)");
const DISTANZA = 16;

export function attivaAbout() {
  const sezione = document.querySelector(".about");
  let livello = 1;

  sezione.querySelectorAll(".icona").forEach((icona, i) => {
    const finestra = document.getElementById(
      icona.getAttribute("aria-controls"),
    );
    const barra = finestra.querySelector(".barra");
    const chiudi = finestra.querySelector(".chiudi");
    const lato = i % 2 ? 1 : -1;
    let piazzata = false;

    const [trascina] = Draggable.create(finestra, {
      type: "x,y",
      trigger: TOCCO.matches ? finestra : barra,
      bounds: sezione,
      cursor: false,
      zIndexBoost: false,
      dragClickables: false,
      allowContextMenu: true,
      onPress: () => barra.classList.add("presa"),
      onRelease: () => barra.classList.remove("presa"),
    });

    const animazione = gsap.fromTo(
      finestra,
      { scale: 0.1 },
      {
        scale: 1,
        duration: 0.3,
        ease: "steps(6)",
        paused: true,
        onReverseComplete: riponi,
      },
    );

    const aperta = () => icona.getAttribute("aria-expanded") === "true";

    function davanti() {
      if (Number(finestra.style.zIndex) === livello) return;
      finestra.style.zIndex = ++livello;
    }

    function piazza() {
      gsap.set(finestra, { scale: 1 });
      if (!piazzata) {
        const affianca = sezione.clientWidth >= finestra.offsetWidth * 1.5;
        gsap.set(
          finestra,
          affianca
            ? { x: (lato * (finestra.offsetWidth + DISTANZA)) / 2 }
            : { y: (lato * sezione.offsetHeight) / 2 },
        );
        trascina.update(true);
        if (!affianca) gsap.set(finestra, { y: `-=${lato * DISTANZA}` });
        piazzata = true;
      }
      trascina.update(true);
    }

    function riponi() {
      const dentro = finestra.contains(document.activeElement);
      finestra.classList.remove("visibile");
      if (dentro) icona.focus({ preventScroll: true });
    }

    function mostra() {
      davanti();
      if (!aperta()) {
        icona.setAttribute("aria-expanded", "true");
        if (!finestra.classList.contains("visibile")) {
          piazza();
          if (!FERMO.matches) gsap.set(finestra, { scale: 0.1 });
        }
        finestra.classList.add("visibile");
        if (FERMO.matches) animazione.progress(1);
        else animazione.play();
      }
      chiudi.focus({ preventScroll: true });
    }

    function nascondi() {
      icona.setAttribute("aria-expanded", "false");
      if (FERMO.matches) {
        animazione.progress(0).pause();
        riponi();
      } else animazione.reverse();
    }

    icona.addEventListener("click", mostra);
    chiudi.addEventListener("click", nascondi);
    finestra.addEventListener("pointerdown", davanti);
    finestra.addEventListener("focusin", davanti);
    finestra.addEventListener("keydown", (e) => {
      if (e.key === "Escape") nascondi();
    });
    window.addEventListener("resize", () => {
      if (aperta()) trascina.applyBounds();
    });
  });
}
