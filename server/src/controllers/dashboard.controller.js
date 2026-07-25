import User from "../models/User.js";
import Project from "../models/Project.js";
import Ticket from "../models/Ticket.js";

export const getAdminDashBoardData = async (req, res, next) => {
  try {
    const [projectCount, ticketCount, openTicketCount, userCount] = await Promise.all([
      Project.countDocuments({ deletedAt: null }),
      Ticket.countDocuments(),
      Ticket.countDocuments({ status: "open" }),
      User.countDocuments({ role: "user" }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        projectCount,
        ticketCount,
        openTicketCount,
        userCount,
      },
    });
  } catch (error) {
    next(error);
  }
};



export const getUserDashBoardData = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [projectCount, myTicketsCount, openTicketsCount, closedTicketsCount] =
      await Promise.all([
        Project.countDocuments({ deletedAt: null }),
        Ticket.countDocuments({ raised_by: userId }),
        Ticket.countDocuments({ raised_by: userId, status: "open" }),
        Ticket.countDocuments({ raised_by: userId, status: "closed" }),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        projectCount,
        myTicketsCount,
        openTicketsCount,
        closedTicketsCount,
      },
    });
  } catch (error) {
    next(error);
  }
};