import StatusDropdown from "../StatusDropdown/StatusDropdown";
import "./TicketCard.css";
import { useNavigate } from "react-router-dom";

import { FaEdit, FaTrash } from "react-icons/fa";

function TicketCard({
  tickets,
  handleEdit,
  fetchTickets,
  onDelete,
  onStatusChange,
}) {
  const navigate = useNavigate();

  return (
    <div className="tickets-grid">
      {tickets.map((ticket) => {
        const isActionDisabled = ticket.status !== "open";

        return (
          <div
            key={ticket._id}
            className="ticket-card"
            onClick={() => navigate(`/view/ticket/${ticket.ticket_number}`)}
          >
            <div className="ticket-header">
              <h3>{ticket.title}</h3>

              <span className={`status ${ticket.status}`}>{ticket.status}</span>
            </div>

            <p className="ticket-project">{ticket.project_id.project_name}</p>

            <p className="ticket-description">{ticket.description}</p>

            <div className="ticket-meta">
              <span>
                Priority : <strong>{ticket.priority}</strong>
              </span>

              <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
            </div>

            {ticket.status === "resolved" && (
              <div
                className="ticket-status-row"
                onClick={(e) => e.stopPropagation()}
              >
                <label>Status</label>

                <StatusDropdown
                  role="user"
                  value={ticket.status}
                  onChange={(status) => onStatusChange(ticket._id, status)}
                />
              </div>
            )}

            <div className="ticket-actions">
              <button
                className={`edit-btn ${isActionDisabled ? "disabled-btn" : ""}`}
                disabled={isActionDisabled}
                onClick={(e) => {
                  e.stopPropagation();
                  handleEdit(ticket);
                }}
              >
                <FaEdit />
              </button>

              <button
                className={`delete-btn ${
                  isActionDisabled ? "disabled-btn" : ""
                }`}
                disabled={isActionDisabled}
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(ticket._id);
                }}
              >
                <FaTrash />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TicketCard;
