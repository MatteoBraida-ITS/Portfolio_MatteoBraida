import { ScrollTrigger } from "gsap/ScrollTrigger";

export function attivaLinguette() {
  const linguette = [...document.querySelectorAll("nav a")];

  function segna(attiva) {
    linguette.forEach((linguetta, i) => {
      if (i === attiva) linguetta.setAttribute("aria-current", "true");
      else linguetta.removeAttribute("aria-current");
    });
  }

  linguette.forEach((linguetta, i) => {
    ScrollTrigger.create({
      trigger: linguetta.getAttribute("href"),
      start: "top 50%",
      onEnter: () => segna(i),
      onLeaveBack: () => segna(i - 1),
    });
  });
}
