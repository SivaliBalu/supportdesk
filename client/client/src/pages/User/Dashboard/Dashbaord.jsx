import React from "react";
import { useAuth } from "../../../utils/hooks/auth.hook";
import DashboardLayout from "../../../layouts/DashboardLayout";
import StatCard from "../../../components/StatCard/StatCard"; 
import {
  FaFolder,
  FaTicketAlt,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa"; 
import './dashboard.css' ; 


function UserDashboard() {
  const { user } = useAuth();
  return (
    <DashboardLayout>
      <div className="dashboard-cards">
        <StatCard title="Projects" value={5} icon={<FaFolder />} />

        <StatCard title="My Tickets" value={12} icon={<FaTicketAlt />} />

        <StatCard title="Open Tickets" value={4} icon={<FaClock />} />

        <StatCard title="Closed Tickets" value={8} icon={<FaCheckCircle />} />
      </div>
    </DashboardLayout>
  );
}

export default UserDashboard;
