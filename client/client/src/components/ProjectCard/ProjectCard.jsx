import React from "react";
import "./ProjectCard.css";
import { FaEdit, FaTrash } from "react-icons/fa";

function ProjectCard({ projects, onEdit, onDelete }) {
  return (
    <div className="projects-grid">
      {projects.map((project) => (
        <div key={project._id} className="project-card">
          <div className="project-card-header">
            <h3>{project.project_name}</h3>

            <span className={`status-badge ${project.status}`}>
              {project.status}
            </span>
          </div>

          <p className="project-description">
            {project.description || "No description available."}
          </p>

          {project.project_url && (
            <a
              href={project.project_url}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Visit Project ↗
            </a>
          )}

          <div className="project-actions">
            <button className="edit-btn" onClick={() => onEdit(project)}>
              <FaEdit />
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(project._id)}
            >
              <FaTrash />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProjectCard;
