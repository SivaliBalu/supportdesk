import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../../layouts/DashboardLayout";
import "./TicketDetails.css";
import {
  getTicketById,
  replyTicket,
  replyTickets,
} from "../../../api/services/ticket.service";
import MessageBubble from "../../../components/MessageBubble/MessageBubble";
import ReplyBox from "../../../components/ReplyBox/ReplyBox";
import { useAuth } from "../../../utils/hooks/auth.hook";

function TicketDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const [ticket, setTicket] = useState(null);
  const [replies, setReplies] = useState([]);
  const [replyLoading, setReplyLoading] = useState(false);

  const fetchTicket = async () => {
    try {
      const response = await getTicketById(id);

      setTicket(response.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchReplies = async () => {
    try {
      const response = await replyTickets(id);

      setReplies(response.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleReply = async (message) => {
    try {
      setReplyLoading(true);

      const payload = {
        message: message,
      };

      await replyTicket(id, payload);

      fetchReplies();
    } finally {
      setReplyLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
    fetchReplies();
  }, []);

  if (!ticket) {
    return (
      <DashboardLayout>
        <div className="ticket-loading">Loading ticket...</div>
      </DashboardLayout>
    );
  }

  const isAdmin = user.role === "admin";
  const route = isAdmin ? "admin" : "user";

  return (
    <DashboardLayout>
      <div className="ticket-details-page">
        <button
          className="back-btn"
          onClick={() => navigate(`/${route}/tickets`)}
        >
          ← Back to Tickets
        </button>

        <div className="ticket-details-card">
          <div className="ticket-title-row">
            <div>
              <h2>{ticket.title}</h2>

              <p className="ticket-number">Ticket #{ticket.ticket_number}</p>
            </div>

            <span className={`status ${ticket.status}`}>{ticket.status}</span>
          </div>

          <div className="ticket-info-grid">
            <div>
              <label>Project</label>
              <p>{ticket.project_id?.project_name}</p>
            </div>

            <div>
              <label>Priority</label>
              <p>{ticket.priority}</p>
            </div>

            <div>
              <label>Created</label>
              <p>{new Date(ticket.createdAt).toLocaleDateString()}</p>
            </div>

            <div>
              <label>Assigned To</label>
              <p>{ticket.assigned_to?.name || "Not Assigned"}</p>
            </div>
          </div>

          <div className="ticket-description-box">
            <h3>Description</h3>

            <p>{ticket.description}</p>
          </div>

          <div className="conversation-section">
            <h3>Conversation</h3>

            {replies.length === 0 ? (
              <div className="empty-conversation">💬 No replies yet.</div>
            ) : (
              replies.map((reply) => (
                <MessageBubble
                  key={reply._id}
                  reply={reply}
                  currentUserId={user.id}
                />
              ))
            )}
          </div>

          <div className="reply-section">
            <ReplyBox loading={replyLoading} onSend={handleReply} />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default TicketDetails;
