import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";
import SocialIcons from "./SocialIcons";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <div className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>{config.developer.fullName.toUpperCase()}</h1>
        </div>
        <div className="landing-info">
          <h2>{config.developer.title}</h2>
        </div>
      </div>
      <div className="landing-visual" aria-hidden="true">
        {children}
        <div className="landing-fallback">
          <img src="/images/character-still.webp" alt="" width="800" height="667" />
        </div>
      </div>
      <SocialIcons />
    </div>
  );
};

export default Landing;
