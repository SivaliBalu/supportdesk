import { Link } from "react-router-dom";
import "./Unauthorized.css";

function Unauthorized() {
  return (
    <div className="unauthorized-container">
      <h1>403</h1>

      <h2>Access Denied</h2>

      <p>
        Sorry, you don't have permission to access this page.
      </p>

      <Link to="/login" className="back-btn">
        Back to Login
      </Link>
    </div>
  );
}

export default Unauthorized;