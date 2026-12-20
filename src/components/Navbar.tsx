import { type MouseEvent, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import Lenis from "lenis";
import { config } from "../config";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);
export let lenis: Lenis | null = null;

const Navbar = () => {
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1025px)");
    let frame: number;

    function stopScrolling() {
      cancelAnimationFrame(frame);
      lenis?.destroy();
      lenis = null;
    }

    function syncScrolling() {
      stopScrolling();
      if (!desktop.matches) return;

      const scroll = new Lenis({
        duration: 1.7,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.7,
        touchMultiplier: 2,
      });
      lenis = scroll;
      if (!document.querySelector(".main-active")) scroll.stop();

      function raf(time: number) {
        scroll.raf(time);
        frame = requestAnimationFrame(raf);
      }
      frame = requestAnimationFrame(raf);
    }

    syncScrolling();
    desktop.addEventListener("change", syncScrolling);
    return () => {
      desktop.removeEventListener("change", syncScrolling);
      stopScrolling();
    };
  }, []);

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>) {
    if (!lenis || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(event.currentTarget.hash.slice(1));
    if (!target) return;

    event.preventDefault();
    lenis.scrollTo(target, { duration: 1.5 });
  }

  return (
    <>
      <nav className="header" aria-label="Main navigation">
        <a href="/#" className="navbar-title" data-cursor="disable">
          TB
        </a>
        <a
          href={`mailto:${config.contact.email}`}
          className="navbar-connect"
          data-cursor="disable"
        >
          {config.contact.email}
        </a>
        <ul>
          <li>
            <a href="#about" onClick={scrollToSection}>
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a href="#work" onClick={scrollToSection}>
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a href="#contact" onClick={scrollToSection}>
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </nav>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
