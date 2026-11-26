import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/common/Loader";

export function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Loader label="Checking session..." />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  return children;
}

export function RoleRoute({ roles = [], children }) {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();
  if (loading) return <Loader label="Checking session..." />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;
  if (roles.length && !roles.includes(user?.role)) {
    const fallback =
      user?.role === "admin"
        ? "/admin/dashboard"
        : user?.role === "instructor"
          ? "/instructor/dashboard"
          : "/student/dashboard";
    return <Navigate to={fallback} replace />;
  }
  return children;
}
