import express from "express"; 
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";
import {getAdminDashBoardData , getUserDashBoardData} from "../controllers/dashboard.controller.js" ; 

const router = express.Router(); 


router.get(
  "/admin",
  authMiddleware,
  roleMiddleware("admin"),
  getAdminDashBoardData
); 

router.get(
  "/user",
  authMiddleware,
  roleMiddleware("user"),
  getUserDashBoardData
);  


export default router;