import { useEffect, useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import "./Projects.css";

import { getProjects } from "../../../api/services/project.service";
import UserProjectCard from "../../../components/UserProjectCard/UserProjectCard";
import TicketModal from "../../../components/TicketModal/TicketModal";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const handleRaiseTicket = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const fetchProjects = async () => {
    try {
      const response = await getProjects();
      setProjects(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const filteredProjects = projects.filter((project) =>
    project.project_name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <DashboardLayout>
      <div className="user-projects-page">
        <div className="user-projects-header">
          <div>
            <h1>Projects</h1>
            <p>Browse available projects and raise support tickets.</p>
          </div>

          <input
            type="text"
            placeholder="Search project..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-projects">
            <div className="empty-icon">📁</div>

            <h3>No Projects Available</h3>

            <p>Please contact your administrator.</p>
          </div>
        ) : (
          <UserProjectCard
            projects={filteredProjects}
            onRaiseTicket={handleRaiseTicket}
          />
        )} 

        {showModal && (
  <TicketModal
    open={showModal}
    project={selectedProject}
    onClose={() => {
      setShowModal(false);
      setSelectedProject(null);
    }}
    onSuccess={() => {
      // Later we'll refresh My Tickets if needed
    }}
  />
)}
      </div>
    </DashboardLayout>
  );
}

export default Projects;
