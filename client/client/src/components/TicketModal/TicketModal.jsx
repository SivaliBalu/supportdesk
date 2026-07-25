import { useState } from "react";
import "./TicketModal.css";
import { showSucess } from "../../utils/toast";
import { createTicket, updateTicket } from "../../api/services/ticket.service";
import { useEffect } from "react";

function TicketModal({ open, onClose, project, onSuccess, ticket }) {
  console.log('project: ', project);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
  });

  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title,
        description: ticket.description,
        priority: ticket.priority,
      });
    } else {
      setFormData({
        title: "",
        description: "",
        priority: "medium",
      });
    }
  }, [ticket]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (ticket) {
        await updateTicket(ticket._id, formData);

        showSucess("Ticket updated successfully");
      } else {
        await createTicket({
          ...formData,
          project_id: project._id,
        });

        showSucess("Ticket created successfully");
      }

      onSuccess();

      onClose();
    } catch (err) {
      console.log(err);
    }
  };

  if (!open) return null;

  return (
    <div className="modal-overlay">
      <div className="ticket-modal">
        <div className="modal-header">
          <div>
            {ticket ? <h2>Update Ticket</h2> : <h2>Raise Ticket</h2>}
          </div>

          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Issue Title</label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ex : Unable to login"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>

            <textarea
              rows="5"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the issue clearly..."
              required
            />
          </div>

          <div className="form-group">
            <label>Priority</label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>

              <option value="medium">Medium</option>

              <option value="high">High</option>
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>

            {ticket ? (
              <button type="submit" className="save-btn">
                Save changes
              </button>
            ) : (
              <button type="submit" className="save-btn">
                Raise Ticket
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TicketModal;
