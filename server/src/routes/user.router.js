import express from "express"; 
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";
import {getAdminDashBoardData , getUserDashBoardData} from "../controllers/dashboard.controller.js" ; 
import { getUserData } from "../controllers/user.controller.js";

const router = express.Router(); 


router.get(
  "/list",
  authMiddleware,
  roleMiddleware("admin"),
  getUserData
);  


export default router;