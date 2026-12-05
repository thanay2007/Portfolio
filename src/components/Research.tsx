import TimelineSection from "./TimelineSection";
import { config } from "../config";

const Research = () => {
  return (
    <TimelineSection
      id="research"
      heading={<>My <span>research</span></>}
      items={config.research}
    />
  );
};

export default Research;
