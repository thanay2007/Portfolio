import { PropsWithChildren, useEffect } from "react";
import { useLoading } from "../context/LoadingProvider";
import About from "./About";
import Achievements from "./Achievements";
import Career from "./Career";
import Contact from "./Contact";
import Research from "./Research";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import TechStackNew from "./TechStackNew";
import CallToAction from "./CallToAction";
import setSplitText from "./utils/splitText";

const MainContainer = ({ children }: PropsWithChildren) => {
  const { isLoading } = useLoading();

  useEffect(() => {
    let mounted = true;
    setSplitText();
    void document.fonts.ready.then(() => {
      if (mounted) setSplitText();
    });
    window.addEventListener("resize", setSplitText);
    return () => {
      mounted = false;
      window.removeEventListener("resize", setSplitText);
    };
  }, []);

  useEffect(() => {
    if (!isLoading) {
      import("./utils/initialFX").then(({ initialFX }) => initialFX());
    }
  }, [isLoading]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <div className="container-main">
        <Landing>{children}</Landing>
        <About />
        <WhatIDo />
        <Career />
        <Research />
        <Achievements />
        <Work />
        <TechStackNew />
        <CallToAction />
        <Contact />
      </div>
    </div>
  );
};

export default MainContainer;
