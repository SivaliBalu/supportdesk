import React from "react";
import { useAuth } from "../../../utils/hooks/auth.hook";
import DashboardLayout from "../../../layouts/DashboardLayout";
import StatCard from "../../../components/StatCard/StatCard";
import { FaFolder, FaTicketAlt, FaCheckCircle, FaClock } from "react-icons/fa";
import "./dashboard.css";
import { useState } from "react";
import { getAdminDashBoardData } from "../../../api/services/dashboard.service";
import { useEffect } from "react";

function AdminDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState({
    projectCount: 0,
    ticketCount: 0,
    openTicketCount: 0,
    userCount: 0,
  });

  const fetchData = async () => {
    const response = await getAdminDashBoardData(); 
    setData({
      projectCount: response.data.data.projectCount,
      ticketCount: response.data.data.ticketCount,
      openTicketCount: response.data.data.openTicketCount,
      userCount: response.data.data.userCount,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <DashboardLayout>
      <div className="dashboard-cards">
        <StatCard title="Projects" value={data.projectCount || 0} icon={<FaFolder />} />

        <StatCard title="Tickets" value={data.ticketCount || 0} icon={<FaTicketAlt />} />

        <StatCard title="Users" value={data.userCount || 0} icon={<FaClock />} />

        <StatCard
          title="Open tickets"
          value={data.openTicketCount || 0}
          icon={<FaCheckCircle />}
        />
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
