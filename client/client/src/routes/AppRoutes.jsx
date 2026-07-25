import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import UserDashboard from "../pages/User/Dashboard/Dashbaord";
import ProtectedRoute from "./ProtectedRoute";
import UserProjects from "../pages/User/Projects/Projects";
import UserTickets from "../pages/User/Tickets/Tickets";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import AdminDashboard from "../pages/Admin/Dashboard/Dashbaord";
import AdminProjects from "../pages/Admin/Projects/Projects";
import AdminTickets from "../pages/Admin/Tickets/Tickets";
import AdminUsers from "../pages/Admin/Users/Users";
import Unauthorized from "../pages/Unauth/Unauthorized";
import RoleProtectedRoute from "./RoleProtectedRoute";
import TicketDetails from "../pages/User/TicketDetails/TicketDetails";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/unauthorized" element={<Unauthorized />} />

        <Route
          path="/user/dashboard"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["user"]}>
                <UserDashboard />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/projects"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["user"]}>
                <UserProjects />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/tickets"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["user"]}>
                <UserTickets />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/view/ticket/:id"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["user", "admin"]}>
                <TicketDetails />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["admin"]}>
                <AdminDashboard />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/projects"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["admin"]}>
                <AdminProjects />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/tickets"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["admin"]}>
                <AdminTickets />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <RoleProtectedRoute roles={["admin"]}>
                <AdminUsers />
              </RoleProtectedRoute>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
