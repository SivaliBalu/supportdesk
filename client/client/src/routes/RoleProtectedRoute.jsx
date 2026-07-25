import { Navigate } from "react-router-dom";
import { useAuth } from "../utils/hooks/auth.hook";

function RoleProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!roles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
}

export default RoleProtectedRoute;