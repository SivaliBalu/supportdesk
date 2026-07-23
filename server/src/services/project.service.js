import Project from "../models/project.js";

// ==========================================
// Create Project
// ==========================================

export const createProjectService = async (projectData, user) => {

  const project = await Project.create({
    ...projectData,
    created_by: user._id,
  });

  return project;
};

// ==========================================
// Get All Projects
// ==========================================

export const getProjectsService = async (user) => {

  let filter = {};

  // User can only view active projects
  if (user.role === "user") {
    filter.status = "active";
  } 


  filter.deletedAt = null ; 

  const projects = await Project.find(filter)
    .sort({ createdAt: -1 });

  return projects;
};

// ==========================================
// Get Single Project
// ==========================================

export const getProjectByIdService = async (projectId) => {

  const project = await Project.findById(projectId)
    .populate("created_by", "name email");

  if (!project) {
    throw new Error("Project not found");
  }

  return project;
};

// ==========================================
// Update Project
// ==========================================

export const updateProjectService = async (projectId, projectData) => {

  const updatedProject = await Project.findByIdAndUpdate(
    projectId,
    projectData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!updatedProject) {
    throw new Error("Project not found");
  }

  return updatedProject;
};

// ==========================================
// Delete Project (Soft Delete)
// ==========================================

export const deleteProjectService = async (projectId) => {
  const deletedProject = await Project.findByIdAndUpdate(
    projectId,
    {
      status: "archived",
      deletedAt: new Date(),
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!deletedProject) {
    throw new Error("Project not found");
  }

  return deletedProject;
};