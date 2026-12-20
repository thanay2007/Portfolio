import { TextSplitter } from "../../utils/textSplitter";
import gsap from "gsap";
import { lenis } from "../Navbar";

export function initialFX() {
  const main = document.querySelector("main.main-body");
  if (!main || main.classList.contains("main-active")) return;

  document.body.style.overflowY = "auto";
  lenis?.start();
  main.classList.add("main-active");
  if (window.matchMedia("(max-width: 1024px), (prefers-reduced-motion: reduce)").matches) {
    document.body.style.backgroundColor = "#0b080c";
    return;
  }

  main.classList.add("main-animated");
  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 1,
  });

  const landingText = new TextSplitter(".landing-intro h2, .landing-intro h1", {
    type: "chars,lines",
    linesClass: "split-line",
  });
  gsap.fromTo(
    landingText.chars,
    { opacity: 0, y: 80, filter: "blur(5px)" },
    {
      opacity: 1,
      duration: 1.2,
      filter: "blur(0px)",
      ease: "power3.inOut",
      y: 0,
      stagger: 0.025,
      delay: 0.3,
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1.2,
      ease: "power1.inOut",
      delay: 0.1,
    }
  );
}
