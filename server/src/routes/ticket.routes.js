import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

import {
  createTicketController,
  getTicketsController,
  getTicketByIdController,
  updateTicketController,
  updateTicketStatusController,
  replyTicketController,
  deleteTicketController,
} from "../controllers/ticket.controller.js";

const router = express.Router();

// ================= USER + ADMIN =================

// Get Tickets
router.get(
  "/",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getTicketsController
);

// Get Ticket By Id
router.get(
  "/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getTicketByIdController
);

// Reply Ticket
router.post(
  "/:id/reply",
  authMiddleware,
  roleMiddleware("user", "admin"),
  replyTicketController
);

// ================= USER =================

// Raise Ticket
router.post(
  "/",
  authMiddleware,
  roleMiddleware("user"),
  createTicketController
);

// Update Own Ticket
router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("user"),
  updateTicketController
);

// Close / Reopen
router.patch(
  "/:id/status",
  authMiddleware,
  roleMiddleware("user", "admin"),
  updateTicketStatusController
);

// ================= ADMIN =================

// Delete Ticket
router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("admin"),
  deleteTicketController
);

export default router;