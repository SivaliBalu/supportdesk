import React from "react";
import { useAuth } from "../utils/hooks/auth.hook";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();

  if (loading) {
    return <h1>Loading..</h1>;
  }

  if (!token) {
   return <Navigate to="/login" replace />;
  }

  return children ; 
}

export default ProtectedRoute;
