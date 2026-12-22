import "./style.css";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable";
import Lenis from "lenis";
import { mostraLinguaggi } from "./linguaggi.js";
import { attivaProgetti } from "./progetti.js";
import { attivaLogo } from "./logo.js";
import { attivaMenu } from "./menu.js";
import { attivaLinguette } from "./linguette.js";
import { attivaFogli } from "./fogli.js";
import { attivaClick } from "./click.js";
import { attivaLettere } from "./lettere.js";

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable);

const MOVIMENTO = "(prefers-reduced-motion: no-preference)";
const MOUSE = "(hover: hover) and (pointer: fine)";

const SALITA = 90;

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

  gsap.from(".progetti", {
    y: SALITA,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: comparsa(".progetti"),
  });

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
    scrollTrigger: comparsa(".contatti h2"),
  });
});

gsap.matchMedia().add(MOVIMENTO, attivaMenu);

gsap.matchMedia().add(MOVIMENTO, attivaFogli);

gsap.matchMedia().add(MOVIMENTO, attivaClick);

gsap.matchMedia().add(MOUSE, attivaLettere);

attivaLinguette();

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
