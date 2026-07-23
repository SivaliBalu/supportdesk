import { useEffect, useState } from "react";
import "./ProjectModal.css";
import {
  createProject,
  updateProject,
} from "../../api/services/project.service"; 
import {showSucess} from "../../utils/toast" ; 


function ProjectModal({ open, onClose, onSuccess, project }) {
  const [formData, setFormData] = useState({
    project_name: "",
    description: "",
    project_url: "",
    status: "active",
  });

  useEffect(() => {
    if (project) {
      setFormData({
        project_name: project.project_name,
        description: project.description,
        project_url: project.project_url,
        status: project.status,
      });
    } else {
      setFormData({
        project_name: "",
        description: "",
        project_url: "",
        status: "active",
      });
    }
  }, [project]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (project) {
      await updateProject(project._id, formData);

      showSucess("Project updated successfully");
    } else {
      await createProject(formData);

      showSucess("Project created successfully");
    }

    onSuccess();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="project-modal">
        <div className="modal-header">
          {project ? <h2>Edit Project</h2> : <h2>Create Project</h2>}

          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Project Name</label>

            <input
              type="text"
              name="project_name"
              value={formData.project_name}
              onChange={handleChange}
              placeholder="Enter project name"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              rows="4"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Briefly describe the project, its purpose and important details..."
            />

            <div className="form-group">
              <label>Project URL</label>

              <input
                type="url"
                name="project_url"
                value={formData.project_url}
                onChange={handleChange}
                placeholder="https://project.company.com"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">Active</option>

              <option value="inactive">Inactive</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            {project ? (
              <button type="submit" className="save-btn">
                Save Changes
              </button>
            ) : (
              <button type="submit" className="save-btn">
                Create Project
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProjectModal;
