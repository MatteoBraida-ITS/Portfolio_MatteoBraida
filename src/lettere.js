import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { SplitText } from "gsap/SplitText";

const FERMO = window.matchMedia("(prefers-reduced-motion: reduce)");

export function attivaLettere() {
  const reset = document.querySelector(".reset");
  const { chars } = SplitText.create(".riga", {
    type: "chars",
    charsClass: "lettera",
  });

  const trascinabili = Draggable.create(chars, {
    type: "x,y",
    bounds: ".hero",
    cursor: false,
    allowContextMenu: true,
    onPress() {
      gsap.killTweensOf(this.target);
      this.update();
      this.target.classList.add("presa");
    },
    onRelease() {
      this.target.classList.remove("presa");
    },
    onDragEnd() {
      reset.classList.add("visibile");
    },
  });

  const rientra = () => trascinabili.forEach((t) => t.applyBounds());
  window.addEventListener("resize", rientra);

  function riordina() {
    reset.classList.remove("visibile");
    gsap.to(chars, {
      x: 0,
      y: 0,
      duration: FERMO.matches ? 0 : 0.6,
      stagger: FERMO.matches ? 0 : 0.03,
      ease: "back.out(1.4)",
      overwrite: true,
      onComplete: () => trascinabili.forEach((t) => t.update()),
    });
  }
  reset.addEventListener("click", riordina);

  return () => {
    window.removeEventListener("resize", rientra);
    reset.removeEventListener("click", riordina);
    reset.classList.remove("visibile");
  };
}
