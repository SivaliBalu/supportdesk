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


export const getUserDashBoardData = () => {

}