import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Spinner from "./Spinner";

// pages only for logged in users
export function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <Spinner />;
  return token ? children : <Navigate to="/login" replace />;
}

// login / signup should not be shown to a logged in user
export function GuestRoute({ children }) {
  const { token, loading } = useAuth();
  if (loading) return <Spinner />;
  return token ? <Navigate to="/" replace /> : children;
}
