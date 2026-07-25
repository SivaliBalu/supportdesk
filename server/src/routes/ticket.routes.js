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
  getTicketRepliesController,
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
  "/view/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getTicketByIdController
);

// Reply Ticket
router.post(
  "/reply/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  replyTicketController
);

// ================= USER =================

// Raise Ticket
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("user"),
  createTicketController
);

// Update Own Ticket
router.put(
  "/update/:id",
  authMiddleware,
  roleMiddleware("user"),
  updateTicketController
);

// Close / Reopen
router.patch(
  "/update-status/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  updateTicketStatusController
);

// ================= ADMIN =================

// Delete Ticket
router.delete(
  "/delete/:id",
  authMiddleware,
  roleMiddleware("admin" , "user"),
  deleteTicketController
); 


router.get(
  "/reply/:id",
  authMiddleware,
  roleMiddleware("user", "admin"),
  getTicketRepliesController
);

export default router;