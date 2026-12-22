import gsap from "gsap";
import { SplitText } from "gsap/SplitText";

const RITMO = 0.045;

export function attivaMenu() {
  const pulizie = [...document.querySelectorAll("nav a")].map((link) => {
    const { chars } = SplitText.create(link, { type: "chars" });

    const riscrivi = gsap
      .timeline({ paused: true })
      .set(chars, { opacity: 0 })
      .set(
        chars,
        { opacity: 1, backgroundColor: "currentColor", stagger: RITMO },
        RITMO,
      )
      .set(
        chars,
        { backgroundColor: "transparent", stagger: RITMO },
        RITMO * 2,
      );

    const parti = (e) => {
      if (e.pointerType === "mouse") riscrivi.restart();
    };
    link.addEventListener("pointerenter", parti);
    return () => link.removeEventListener("pointerenter", parti);
  });

  return () => pulizie.forEach((pulisci) => pulisci());
}
