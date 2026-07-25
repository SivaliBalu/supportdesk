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
import { getUserDashBoardData } from "../../../api/services/dashboard.service";
import { useState , useEffect} from "react";


function UserDashboard() {
  const { user } = useAuth(); 


    const [data, setData] = useState({
      projectCount: 0,
      myTicketsCount: 0,
      openTicketsCount: 0,
      closedTicketsCount: 0,
    });
  
    const fetchData = async () => {
      const response = await getUserDashBoardData(); 
      setData({
        projectCount: response.data.data.projectCount,
        myTicketsCount: response.data.data.myTicketsCount,
        openTicketsCount: response.data.data.openTicketsCount,
        closedTicketsCount: response.data.data.closedTicketsCount,
      });
    };
  
    useEffect(() => {
      fetchData();
    }, []); 


  return (
    <DashboardLayout>
      <div className="dashboard-cards">
        <StatCard title="Projects" value={data.projectCount} icon={<FaFolder />} />

        <StatCard title="My Tickets" value={data.myTicketsCount} icon={<FaTicketAlt />} />

        <StatCard title="Open Tickets" value={data.openTicketsCount} icon={<FaClock />} />

        <StatCard title="Closed Tickets" value={data.closedTicketsCount} icon={<FaCheckCircle />} />
      </div>
    </DashboardLayout>
  );
}

export default UserDashboard;
