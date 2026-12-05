import { useState } from "react";
import { config } from "../config";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section className="whatIDO" aria-labelledby="what-i-do-title">
      <h2 className="what-title" id="what-i-do-title">
        What<br />I<br /><span>Do</span>
      </h2>
      <div className="what-box-in">
        <p className="what-hint">
          <span className="what-hint-hover">Hover over a role to explore it.</span>
          <span className="what-hint-tap">Select a role to explore it.</span>
        </p>
        {config.activities.map(({ title, subtitle, description, link }, index) => {
          const expanded = active === title;
          const panel = `role-detail-${index}`;
          return (
            <div className="what-content" key={title}
              onPointerEnter={event => {
                if (event.pointerType === "mouse") setActive(title);
              }}
              onPointerLeave={event => {
                if (event.pointerType === "mouse") setActive(current => current === title ? null : current);
              }}
              onBlur={event => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setActive(current => current === title ? null : current);
                }
              }}
            >
              <button type="button" aria-expanded={expanded} aria-controls={panel}
                onClick={event => {
                  if (event.detail && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                    setActive(title);
                  } else {
                    setActive(current => current === title ? null : title);
                  }
                }}>
                <span className="what-card-heading">
                  <span className="what-card-title">{title}</span>
                  <span className="what-card-subtitle">{subtitle}</span>
                </span>
                <span className="what-arrow" aria-hidden="true" />
              </button>
              <div id={panel} className="what-panel" aria-hidden={!expanded}>
                <div className="what-clip"><div className="what-card-body">
                <p>{description}</p>
                {link && <a tabIndex={expanded ? 0 : -1} href={link.url} data-cursor="disable">{link.label} <span aria-hidden="true">→</span></a>}
                </div></div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhatIDo;
