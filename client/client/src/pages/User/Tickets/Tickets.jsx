import { useEffect, useState } from "react";
import DashboardLayout from "../../../layouts/DashboardLayout";
import "./Tickets.css";

import {
  deleteTicket,
  getMyTickets,
  updateTicketStatus,
} from "../../../api/services/ticket.service";

import TicketCard from "../../../components/TicketCard/TicketCard";
import TicketModal from "../../../components/TicketModal/TicketModal";
import { confirmDelete } from "../../../utils/alert";
import { showError, showSucess } from "../../../utils/toast";

function Tickets() {
  const [tickets, setTickets] = useState([]);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [selectedTicket, setSelectedTicket] = useState(null);

  const fetchTickets = async () => {
    try {
      const response = await getMyTickets();

      setTickets(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const filteredTickets = tickets.filter((ticket) =>
    ticket.title.toLowerCase().includes(search.toLowerCase()),
  );

  const handleEdit = (ticket) => {
    setSelectedTicket(ticket);

    setShowModal(true);
  };

  const handleDelete = async (id) => {
    const isConfirm = await confirmDelete(
      "Delete this ticket ?",
      "This action cannot be undone.",
    );
    if (!isConfirm) {
      return;
    }

    try {
      await deleteTicket(id);
      showSucess("Ticket Deleted sucessfully !");
      await fetchTickets();
    } catch (err) {
      console.log('err: ', err);
      showError(err);
    }
  };

  const handleStatusChange = async (ticketId, status) => {
    try {
      await updateTicketStatus(ticketId, status);

      fetchTickets();
    } catch (err) {
      console.log('err: ', err);
      showError(err.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <DashboardLayout>
      <div className="tickets-page">
        <div className="tickets-header">
          <div>
            <h1>My Tickets</h1>

            <p>Track and manage your support requests.</p>
          </div>

          <input
            type="text"
            placeholder="Search ticket..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {filteredTickets.length === 0 ? (
          <div className="empty-tickets">
            <div className="empty-icon">🎫</div>

            <h3>No Tickets Found</h3>

            <p>You haven't raised any tickets yet.</p>
          </div>
        ) : (
          <TicketCard
            tickets={filteredTickets}
            handleEdit={handleEdit}
            fetchTickets={fetchTickets}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        )}

        {showModal && (
          <TicketModal
            open={showModal}
            ticket={selectedTicket}
            onClose={() => {
              setShowModal(false);
              setSelectedTicket(null);
            }}
            onSuccess={fetchTickets}
          />
        )}
      </div>
    </DashboardLayout>
  );
}

export default Tickets;
