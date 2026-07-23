import {
  createProjectService,
  getProjectsService,
  getProjectByIdService,
  updateProjectService,
  deleteProjectService,
} from "../services/project.service.js";


// ==========================
// Create Project
// ==========================

export const createProjectController = async (req, res) => {
  try {

    const project = await createProjectService(req.body, req.user);

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      data: project,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================
// Get All Projects
// ==========================

export const getProjectsController = async (req, res) => {
  try {

    const projects = await getProjectsService(req.user);

    return res.status(200).json({
      success: true,
      data: projects,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================
// Get Project By Id
// ==========================

export const getProjectByIdController = async (req, res) => {
  try {

    const project = await getProjectByIdService(req.params.id);

    return res.status(200).json({
      success: true,
      data: project,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================
// Update Project
// ==========================

export const updateProjectController = async (req, res) => {
  try {

    const updatedProject = await updateProjectService(
      req.params.id,
      req.body
    );

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      data: updatedProject,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// ==========================
// Delete Project
// ==========================

export const deleteProjectController = async (req, res) => {
  try {

    await deleteProjectService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Project deleted successfully",
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};