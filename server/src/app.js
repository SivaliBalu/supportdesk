import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js"; 
import dashboardRoutes from "./routes/dashboard.router.js" ; 

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/projects", projectRoutes); 

app.use("/api/dashboard"  ,dashboardRoutes )

export default app;