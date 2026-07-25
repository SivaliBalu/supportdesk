import Ticket from "../models/ticket.js";
import TicketReply from "../models/ticketReply.js";


const generateTicketNumber = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 4; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }
  return result;
};

const generateUniqueTicketNumber = async () => {
  const MAX_ATTEMPTS = 5;

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const candidate = generateTicketNumber();
    const exists = await Ticket.exists({ ticket_number: candidate });

    if (!exists) {
      return candidate;
    }
  }

  throw new Error(
    "Failed to generate a unique ticket number, please try again",
  );
};

// Raise Ticket
export const createTicketService = async (ticketData, user) => {
  console.log('user: ', user);
  const ticket_number = await generateUniqueTicketNumber();

  return await Ticket.create({
    ...ticketData,
    ticket_number,
    raised_by: user.id,
  });
};

// Get Tickets
export const getTicketsService = async (user) => {
  let filter = {};

  if (user.role === "user") {
    filter.raised_by = user.id;
  }

  return await Ticket.find(filter)
    .populate("project_id", "project_name")
    .populate("raised_by", "name email")
    .sort({ createdAt: -1 });
};

// Get Ticket By Id
export const getTicketByIdService = async (ticket_number, user) => {
  let filter = { ticket_number: ticket_number };

  if (user.role === "user") {
    filter.raised_by = user.id;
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
export const updateTicketService = async (ticketId, ticketData, user) => {
  let filter = { _id: ticketId };

  if (user.role === "user") {
    filter.raised_by = user.id;
  }

  const ticket = await Ticket.findOneAndUpdate(filter, ticketData, {
    new: true,
    runValidators: true,
  });

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Update Status
export const updateTicketStatusService = async (ticketId, status, user) => {
  let filter = { _id: ticketId };

  if (user.role === "user") {
    filter.raised_by = user.id;
  }

  const ticket = await Ticket.findOneAndUpdate(
    filter,
    { status },
    { new: true },
  );

  if (!ticket) {
    throw new Error("Ticket not found");
  }

  return ticket;
};

// Reply
export const replyTicketService = async (ticketId, body, user) => {
  return await TicketReply.create({
    ticket_id: ticketId,
    sender: user.id,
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




export const getTicketRepliesService = async (ticketId) => {
  const replies = await TicketReply.find({
    ticket_id: ticketId,
  })
    .populate("sender", "name email role")
    .sort({ createdAt: 1 });

  return replies;
};