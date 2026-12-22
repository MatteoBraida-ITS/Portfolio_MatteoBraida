import "./style.css";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { mostraLinguaggi } from "./linguaggi.js";
import { attivaProgetti } from "./progetti.js";
import { attivaLogo } from "./logo.js";
import { attivaMenu } from "./menu.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const MOVIMENTO = "(prefers-reduced-motion: no-preference)";

const SALITA = 90;
const RIPOSO = { "--peso": 500, "--forma": 2 };
const RAGGIO = 320;

gsap.matchMedia().add(MOVIMENTO, () => {
  const { chars } = SplitText.create(".riga", {
    type: "chars",
    charsClass: "lettera",
  });

  const hero = document.querySelector(".hero");
  const livelli = chars.map(() => 0);
  const animazioni = [];
  let pronto = false;
  let ultimoScroll = -Infinity;

  gsap
    .timeline({ onComplete: () => (pronto = true) })
    .fromTo(
      chars,
      { "--peso": 100, "--forma": 14, opacity: 0 },
      {
        ...RIPOSO,
        opacity: 1,
        duration: 0.9,
        stagger: 0.07,
        ease: "power3.out",
      },
    )
    .from(".intro", { y: 24, opacity: 0, duration: 0.6 }, "-=0.5");

  function reagisci(e) {
    if (
      !pronto ||
      performance.now() - ultimoScroll < 200 ||
      hero.getBoundingClientRect().bottom < 0
    )
      return;
    chars.forEach((lettera, i) => {
      const r = lettera.getBoundingClientRect();
      const distanza = Math.hypot(
        e.clientX - (r.left + r.width / 2),
        e.clientY - (r.top + r.height / 2),
      );
      const forza = Math.round(Math.max(0, 1 - distanza / RAGGIO) * 6) / 6;
      if (forza === livelli[i]) return;
      livelli[i] = forza;
      animazioni[i]?.kill();
      animazioni[i] = gsap.to(lettera, {
        "--peso": 500 + forza * 400,
        "--forma": 2 + forza * 12,
        duration: 0.4,
      });
    });
  }

  function torna() {
    if (!pronto) return;
    livelli.fill(0);
    chars.forEach((lettera, i) => {
      animazioni[i]?.kill();
      animazioni[i] = gsap.to(lettera, { ...RIPOSO, duration: 0.8 });
    });
  }

  function ferma() {
    ultimoScroll = performance.now();
    if (!pronto) return;
    animazioni.forEach((a) => a?.kill());
    livelli.fill(-1);
  }

  window.addEventListener("wheel", ferma, { passive: true });
  window.addEventListener("scroll", ferma, { passive: true });
  window.addEventListener("pointermove", reagisci);
  document.documentElement.addEventListener("pointerleave", torna);

  return () => {
    window.removeEventListener("wheel", ferma);
    window.removeEventListener("scroll", ferma);
    window.removeEventListener("pointermove", reagisci);
    document.documentElement.removeEventListener("pointerleave", torna);
  };
});

gsap.matchMedia().add(MOVIMENTO, () => {
  const lenis = new Lenis({ anchors: true });
  const aggiorna = (secondi) => lenis.raf(secondi * 1000);

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(aggiorna);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(aggiorna);
    gsap.ticker.lagSmoothing(500, 33);
    lenis.destroy();
  };
});

const comparsa = (trigger, start = "top 90%") => ({
  trigger,
  start,
  toggleActions: "play none none reverse",
});

gsap.matchMedia().add(MOVIMENTO, () => {
  gsap.utils.toArray("h2").forEach((titolo) => {
    const { chars } = SplitText.create(titolo, { type: "words,chars" });
    gsap.from(chars, {
      yPercent: 50,
      opacity: 0,
      duration: 0.3,
      ease: "steps(4)",
      stagger: 0.04,
      scrollTrigger: comparsa(titolo),
    });
  });

  gsap
    .timeline({ scrollTrigger: comparsa(".progetti") })
    .from(".progetti", { y: SALITA, duration: 0.8, ease: "power3.out" })
    .from(".progetto", { opacity: 0, duration: 0.5, stagger: 0.15 }, 0);

  gsap.utils.toArray(".gruppo").forEach((gruppo) => {
    gsap.from(gruppo.querySelectorAll("h3, li"), {
      x: -50,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: comparsa(gruppo, "top 98%"),
    });
  });

  gsap.from(".recapiti a", {
    y: 30,
    opacity: 0,
    duration: 0.6,
    delay: 0.4,
    ease: "power3.out",
    stagger: 0.12,
    scrollTrigger: comparsa("#contatti h2"),
  });
});

gsap.matchMedia().add(MOVIMENTO, attivaMenu);

attivaLogo();

attivaProgetti();

document.querySelectorAll(".linguaggi").forEach(async (blocco) => {
  await mostraLinguaggi(blocco);
  ScrollTrigger.refresh();

  gsap.matchMedia().add(MOVIMENTO, () => {
    gsap.from(blocco.querySelectorAll(".matrice .pixel"), {
      scale: 0,
      duration: 0.4,
      force3D: false,
      clearProps: "transform",
      ease: "back.out(2)",
      stagger: { grid: "auto", from: "start", amount: 1 },
      scrollTrigger: {
        trigger: blocco,
        start: `top-=${SALITA} 95%`,
        once: true,
      },
    });
  });
});
