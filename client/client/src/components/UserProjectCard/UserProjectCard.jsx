import "./UserProjectCard.css";
import { FiExternalLink } from "react-icons/fi";

function UserProjectCard({ projects, onRaiseTicket }) {
  return (
    <div className="user-project-grid">
      {projects.map((project) => (
        <div key={project._id} className="user-project-card">
          <div className="project-top">
            <h3>{project.project_name}</h3>

            <span className={`status-badge ${project.status}`}>
              {project.status}
            </span>
          </div>

          <p>{project.description}</p>

          {project.project_url && (
            <a
              href={project.project_url}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Visit Project <FiExternalLink />
            </a>
          )}

          <div className="project-footer">
            <button
              className="raise-ticket-btn"
              onClick={() => onRaiseTicket(project)}
            >
              Raise Ticket
            </button>{" "}
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserProjectCard;
