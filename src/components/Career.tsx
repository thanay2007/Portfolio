import TimelineSection from "./TimelineSection";
import { config } from "../config";

const Career = () => {
  return (
    <TimelineSection
      id="education"
      heading={
        <>
          My <span>education</span>
        </>
      }
      items={config.experiences}
      showFullPeriod
    />
  );
};

export default Career;
