import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const BARRA = 64;
const DERIVA = 0.14;
const BUIO = 0.55;

export function attivaFogli() {
  const radice = document.documentElement;
  const fogli = [...document.querySelectorAll(".foglio")];
  const ancore = [...document.querySelectorAll(".ancora")];

  radice.classList.add("sovrapposti");

  const misura = new ResizeObserver((voci) => {
    voci.forEach(({ target }) =>
      target.style.setProperty("--alto", `${target.offsetHeight}px`),
    );
  });
  fogli.forEach((foglio) => misura.observe(foglio));

  const ombre = fogli.slice(0, -1).map((foglio, i) => {
    const ombra = document.createElement("div");
    ombra.className = "ombra";
    foglio.append(ombra);

    gsap
      .timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: ancore[i + 1],
          start: "top bottom",
          end: `top ${BARRA}px`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      .to(foglio, { y: () => -window.innerHeight * DERIVA }, 0)
      .to(ombra, { opacity: BUIO }, 0);

    return ombra;
  });

  function scopri(e) {
    const i = fogli.findIndex((foglio) => foglio.contains(e.target));
    if (i < 0 || !e.target.matches(":focus-visible")) return;
    const bordo =
      ancore[i + 1]?.getBoundingClientRect().top ?? window.innerHeight;
    if (e.target.getBoundingClientRect().bottom < bordo) return;
    const dentro =
      e.target.getBoundingClientRect().top -
      fogli[i].getBoundingClientRect().top;
    const inizio = ancore[i].getBoundingClientRect().top + window.scrollY;
    window.scrollTo(
      0,
      inizio - BARRA + Math.max(0, dentro - window.innerHeight / 2),
    );
  }
  document.addEventListener("focusin", scopri);
  ScrollTrigger.refresh();

  return () => {
    document.removeEventListener("focusin", scopri);
    misura.disconnect();
    ombre.forEach((ombra) => ombra.remove());
    radice.classList.remove("sovrapposti");
  };
}
