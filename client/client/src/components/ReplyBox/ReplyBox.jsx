import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import "./ReplyBox.css";

function ReplyBox({ onSend, loading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    const text = message.trim();

    if (!text) return;

    onSend(text);

    setMessage("");
  };

  return (
    <div className="reply-box">
      <textarea
        placeholder="Type your reply..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={5}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
      >
        <FaPaperPlane />

        {loading ? "Sending..." : "Send Reply"}
      </button>

    </div>
  );
}

export default ReplyBox;