import { useEffect, useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import "./Projects.css";
import {
  deleteProject,
  getProjects,
} from "../../../api/services/project.service";
import ProjectModal from "../../../components/ProjectModal/ProjectModal";
import ProjectCard from "../../../components/ProjectCard/ProjectCard";
import { confirmDelete } from "../../../utils/alert";
import { showError, showSucess } from "../../../utils/toast";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const fetchProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };
  const handleEdit = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const isConfirm = await confirmDelete();
    if (!isConfirm) {
      return;
    }

    try {
      await deleteProject(id);
      showSucess("Project Deleted sucessfully !");
      await fetchProjects();
    } catch (err) {
      showError(err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <DashboardLayout>
      <div className="projects-page">
        {/* Header */}
        <div className="projects-header">
          <div>
            <h2>Projects</h2>
            <p>Manage all projects in your organization.</p>
          </div>

          <button
            className="add-project-btn"
            onClick={() => setShowModal(true)}
          >
            + Add Project
          </button>
        </div>

        {/* Projects list */}

        {projects.length === 0 ? (
          <div className="empty-projects">
            <div className="empty-icon">📁</div>

            <h3>No Projects Yet</h3>

            <p>Start by creating your first project.</p>

            <button
              className="add-project-btn"
              onClick={() => setShowModal(true)}
            >
              Create Project
            </button>
          </div>
        ) : (
          <ProjectCard
            projects={projects}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}

        {/* Modal */}

        {showModal && (
          <div>
            {
              <ProjectModal
                open={showModal}
                project={selectedProject}
                onClose={() => {
                  setShowModal(false);
                  setSelectedProject(null);
                }}
                onSuccess={fetchProjects}
              />
            }
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Projects;
