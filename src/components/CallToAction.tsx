import { Link } from "react-router-dom";
import "./styles/CallToAction.css";

const CallToAction = () => {
  return (
    <div className="cta-section">
      <Link to="/play" className="cta-btn" data-cursor="disable">
        Play With Me →
      </Link>
    </div>
  );
};

export default CallToAction;
