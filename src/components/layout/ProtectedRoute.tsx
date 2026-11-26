import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
export default function ProtectedRoute() {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="page-loader">Loading your FreshCart…</div>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
