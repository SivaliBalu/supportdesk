import "./AdminTicketCard.css";

import { FaEye } from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import StatusDropdown from "../StatusDropdown/StatusDropdown";

function AdminTicketCard({ tickets ,  handleStatusChange}) {
  const navigate = useNavigate();

  return (
    <div className="tickets-grid">
      {tickets.map((ticket) => (
        <div className="admin-ticket-card" key={ticket._id}>
          <div className="ticket-header">
            <h3>{ticket.title}</h3>

            <span className={`status ${ticket.status}`}>{ticket.status}</span>
          </div>

          <p className="ticket-project">{ticket.project_id.project_name}</p>

          <p className="ticket-description">{ticket.description}</p>

          <div className="ticket-meta">
            <span>
              Priority :<strong> {ticket.priority}</strong>
            </span>

            <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="ticket-assigned">
            Raised by :
            <strong>
              {ticket.raised_by.name ? ticket.raised_by.name : "User"}
            </strong>
          </div>

          {ticket.status !== "closed" && ticket.status !== "resolved" &&(
            <div className="ticket-status-row">
              <label>Status</label>

              <StatusDropdown
                role="admin"
                value={ticket.status}
                onChange={(status) => handleStatusChange(ticket._id, status)}
              />
            </div>
          )}

          <button
            className="view-btn"
            onClick={() => navigate(`/view/ticket/${ticket.ticket_number}`)}
          >
            <FaEye />
            View Ticket
          </button>
        </div>
      ))}
    </div>
  );
}

export default AdminTicketCard;
