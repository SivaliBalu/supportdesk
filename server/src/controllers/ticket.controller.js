import {
  createTicketService,
  getTicketsService,
  getTicketByIdService,
  updateTicketService,
  updateTicketStatusService,
  replyTicketService,
  deleteTicketService,
  getTicketRepliesService,
} from "../services/ticket.service.js";

export const createTicketController = async (req, res) => {
  try {
    const ticket = await createTicketService(req.body, req.user);

    return res.status(201).json({
      success: true,
      message: "Ticket raised successfully",
      data: ticket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTicketsController = async (req, res) => {
  try {
    const tickets = await getTicketsService(req.user);

    return res.status(200).json({
      success: true,
      data: tickets,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getTicketByIdController = async (req, res) => {
  try {
    const ticket = await getTicketByIdService(req.params.id, req.user);

    return res.status(200).json({
      success: true,
      data: ticket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateTicketController = async (req, res) => {
  try {
    const ticket = await updateTicketService(
      req.params.id,
      req.body,
      req.user
    );

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateTicketStatusController = async (req, res) => {
  try {
    const ticket = await updateTicketStatusService(
      req.params.id,
      req.body.status,
      req.user
    );

    return res.status(200).json({
      success: true,
      message: "Status updated successfully",
      data: ticket,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const replyTicketController = async (req, res) => {
  try {
    const reply = await replyTicketService(
      req.params.id,
      req.body,
      req.user
    );

    return res.status(201).json({
      success: true,
      message: "Reply added successfully",
      data: reply,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const deleteTicketController = async (req, res) => {
  try {
    await deleteTicketService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




export const getTicketRepliesController = async (req, res) => {
  try {
    const { id } = req.params;

    const replies = await getTicketRepliesService(id);

    return res.status(200).json({
      success: true,
      data: replies,
    });
  } catch (error) {
    console.error("Get Ticket Replies Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch ticket replies",
    });
  }
};