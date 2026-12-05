import { ReactNode } from "react";
import "./styles/Career.css";

export interface TimelineItem {
  position: string;
  company: string;
  period?: string;
  description: string;
}

interface TimelineSectionProps {
  id?: string;
  heading: ReactNode;
  items: TimelineItem[];
  /** Show the full period ("2024 - Present") instead of the short year/"NOW". */
  showFullPeriod?: boolean;
}

export const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  if (period.includes(" - ")) {
    return period.split(" - ")[0]; // Show start year for ranges
  }
  return period; // Single year like "2021"
};

/**
 * Shared timeline layout used by the Career, Research and Achievements
 * sections. Renders the same markup/classes so all three look identical.
 */
const TimelineSection = ({
  id,
  heading,
  items,
  showFullPeriod = false,
}: TimelineSectionProps) => {
  return (
    <div className="career-section section-container" id={id}>
      <div className="career-container">
        <h2>{heading}</h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {items.map((item, index) => (
            <div key={index} className="career-info-box">
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{item.position}</h4>
                  <h5>{item.company}</h5>
                </div>
                {item.period && (
                  <h3 className={showFullPeriod ? "career-period-full" : ""}>
                    {showFullPeriod ? item.period : getDisplayYear(item.period)}
                  </h3>
                )}
              </div>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TimelineSection;
