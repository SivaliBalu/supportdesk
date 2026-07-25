import "./MessageBubble.css";

function MessageBubble({ reply, currentUserId }) {
    console.log('currentUserId: ', currentUserId);

  const isMine = reply.sender._id === currentUserId;
  console.log('isMine: ', isMine);

  return (
    <div
      className={`message-row ${
        isMine ? "admin-row" : "user-row"
      }`}
    >
      <div
        className={`message-bubble ${
          isMine ? "admin-bubble" : "user-bubble"
        }`}
      >
        <div className="message-header">

          <span className="message-sender">
            {isMine
              ? "You"
              : reply.sender.name}
          </span>

          <span className="message-time">
            {new Date(reply.createdAt).toLocaleString()}
          </span>

        </div>

        <p className="message-text">
          {reply.message}
        </p>
      </div>
    </div>
  );
}

export default MessageBubble;