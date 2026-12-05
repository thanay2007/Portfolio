import TimelineSection from "./TimelineSection";
import { config } from "../config";

const Achievements = () => {
  return (
    <TimelineSection
      id="achievements"
      heading={
        <>
          My achievements <span>&</span>
          <br /> milestones
        </>
      }
      items={config.achievements}
    />
  );
};

export default Achievements;
