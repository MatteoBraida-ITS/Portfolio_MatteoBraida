import { ScrollTrigger } from "gsap/ScrollTrigger";

export async function attivaLogo() {
  const logo = document.querySelector(".logo");
  const cognome = logo.querySelector(".cognome");
  const [nome, fineCognome] = logo.querySelectorAll(".resto");

  ScrollTrigger.create({
    trigger: "h1",
    start: "bottom 64px",
    onEnter: () => logo.classList.add("esteso"),
    onLeaveBack: () => logo.classList.remove("esteso"),
  });

  await document.fonts.ready;
  const spazio = parseFloat(getComputedStyle(cognome).marginLeft);
  const scarto = nome.offsetWidth + spazio;
  if (!nome.offsetWidth) return;
  logo.style.setProperty("--scarto", `${scarto}px`);
  logo.style.setProperty("--taglio", `${scarto + fineCognome.offsetWidth}px`);
}
