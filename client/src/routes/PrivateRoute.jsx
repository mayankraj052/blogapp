// src/routes/PrivateRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * PrivateRoute: Wrap protected pages with this.
 * - If auth is still loading -> return null (or a spinner)
 * - If token exists -> render children
 * - Otherwise -> redirect to /login
 */
const PrivateRoute = ({ children }) => {
  const { token, loading } = useAuth();

  // while restoring auth state, you can show nothing or a loader
  if (loading) return null; // or return <div>Loading...</div>;

  return token ? children : <Navigate to="/login" replace />;
};

export default PrivateRoute;
