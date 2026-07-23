import Ticket from "../models/ticket.model.js";
import TicketReply from "../models/ticketReply.model.js";

// Raise Ticket
export const createTicketService = async (ticketData, user) => {

  return await Ticket.create({
    ...ticketData,
    raised_by: user._id,
  });

};

// Get Tickets
export const getTicketsService = async (user) => {

  let filter = {};

  if (user.role === "user") {
    filter.raised_by = user._id;
  }

  return await Ticket.find(filter)
    .populate("project_id", "project_name")
    .populate("raised_by", "name email")
    .populate("assigned_to", "name email")
    .sort({ createdAt: -1 });

};

// Get Ticket By Id
export const getTicketByIdService = async (ticketId, user) => {

  let filter = { _id: ticketId };

  if (user.role === "user") {
    filter.raised_by = user._id;
  }

  const ticket = await Ticket.findOne(filter)
    .populate("project_id")
    .populate("raised_by", "name email")
    .populate("assigned_to", "name email");

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;

};

// Update Ticket
export const updateTicketService = async (
  ticketId,
  ticketData,
  user
) => {

  let filter = { _id: ticketId };

  if (user.role === "user") {
    filter.raised_by = user._id;
  }

  const ticket = await Ticket.findOneAndUpdate(
    filter,
    ticketData,
    {
      new: true,
      runValidators: true,
    }
  );

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;

};

// Update Status
export const updateTicketStatusService = async (
  ticketId,
  status,
  user
) => {

  let filter = { _id: ticketId };

  if (user.role === "user") {
    filter.raised_by = user._id;
  }

  const ticket = await Ticket.findOneAndUpdate(
    filter,
    { status },
    { new: true }
  );

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;

};

// Reply
export const replyTicketService = async (
  ticketId,
  body,
  user
) => {

  return await TicketReply.create({
    ticket_id: ticketId,
    sender: user._id,
    message: body.message,
  });

};

// Delete
export const deleteTicketService = async (ticketId) => {

  const ticket = await Ticket.findByIdAndDelete(ticketId);

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;

};