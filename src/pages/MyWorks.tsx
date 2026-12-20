import { config } from "../config";
import "./MyWorks.css";

const MyWorks = () => {
  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <a href="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </a>
        <h1>
          All <span>Works</span>
        </h1>
      </div>

      <div className="myworks-grid">
        {config.projects.map((project) => (
          <div className="myworks-card" key={project.id} data-cursor="disable">
            <div className="myworks-card-image">
              <img src={project.image} alt="" width={1120} height={701} loading="lazy" decoding="async" />
            </div>
            <div className="myworks-card-info">
              <h2>{project.title}</h2>
              <p className="myworks-card-category">{project.category}</p>
              <p className="myworks-card-description">{project.description}</p>
              <p className="myworks-card-tech">{project.technologies}</p>
              <a
                className="myworks-repository"
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title} on GitHub`}
              >
                View on GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyWorks;
