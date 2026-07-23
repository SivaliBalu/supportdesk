import authMiddleware from "./auth.middleware.js";

const roleMiddleware = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // req.user comes from authMiddleware
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          success: false,
          message: "Access Denied",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Something went wrong",
      });
    }
  };
};

export default roleMiddleware;