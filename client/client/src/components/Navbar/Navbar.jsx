import { useNavigate } from "react-router-dom";
import { useAuth } from "../../utils/hooks/auth.hook";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const logoutHandler = () => {
    logout();

    navigate("/login", {  
      replace: true,
    });
  };

  return (
    <header className="navbar">
      <div className="logo">SupportDesk</div>

      <div className="navbar-right">
        <span className="user-name">Welcome {user?.name} 👋</span>

        <button className="logout-btn" onClick={logoutHandler}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;
