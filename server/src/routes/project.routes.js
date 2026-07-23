import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

import {
  createProjectController,
  getProjectsController,
  getProjectByIdController,
  updateProjectController,
  deleteProjectController,
} from "../controllers/project.controller.js";

const router = express.Router();

// ======================
// User + Admin
// ======================

router.get(
  "/",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getProjectsController
);

router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getProjectByIdController
);

// ======================
// Admin Only
// ======================

router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createProjectController
);

router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("admin"),
  updateProjectController
);

router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteProjectController
);

export default router;