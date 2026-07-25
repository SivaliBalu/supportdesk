import { useEffect, useState } from "react";
import "./Tickets.css";

import "./Tickets.css";
import {
  getMyTickets,
  updateTicketStatus,
} from "../../../api/services/ticket.service";
import AdminTicketCard from "../../../components/AdminTicketCard/AdminTicketCard";
import DashboardLayout from "../../../layouts/DashboardLayout";
import { showError, showSucess } from "../../../utils/toast";

function AdminTickets() {
  const [tickets, setTickets] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const fetchTickets = async () => {
    try {
      setLoading(true);

      const response = await getMyTickets();

      setTickets(response.data.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (ticketId, status) => {
    try {
      await updateTicketStatus(ticketId, status);

      fetchTickets();
    } catch (err) {
      showError(err.response?.data?.message || "Failed to update status");
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const filteredTickets = tickets.filter((ticket) => {
    const keyword = search.toLowerCase();

    return (
      ticket.title.toLowerCase().includes(keyword) ||
      ticket.project_id.project_name.toLowerCase().includes(keyword)
    );
  });

  return (
    <DashboardLayout>
      <div className="admin-tickets-page">
        <div className="ticket-page-header">
          <div>
            <h1>Ticket Management</h1>

            <p>Manage all customer support tickets.</p>
          </div>

          <input
            type="text"
            placeholder="Search tickets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <h3>Loading...</h3>
        ) : (
          <AdminTicketCard
            tickets={filteredTickets}
            handleStatusChange={handleStatusChange}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

export default AdminTickets;
