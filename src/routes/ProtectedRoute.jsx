import { Navigate, Outlet, useLocation } from "react-router-dom";

const MANAGER_ALLOWED_PATHS = [
  "/admin/dashboard",
  "/admin/dresses",
  "/admin/inventory",
  "/admin/orders",
  "/admin/rentals",
  "/admin/customers",
];

function readCurrentUser() {
  try {
    const rawUser =
      sessionStorage.getItem("smartstock_current_user") ||
      localStorage.getItem("smartstock_current_user");

    if (!rawUser) return null;

    const currentUser = JSON.parse(rawUser);

    if (!currentUser.id || !currentUser.role) return null;

    if (String(currentUser.status).toLowerCase() !== "active") {
      return null;
    }

    return {
      ...currentUser,
      role: String(currentUser.role).toLowerCase(),
    };
  } catch {
    return null;
  }
}

function ProtectedRoute({ allowedRoles }) {
  const location = useLocation();
  const currentUser = readCurrentUser();

  if (!currentUser) {
    localStorage.removeItem("smartstock_current_user");
    sessionStorage.removeItem("smartstock_current_user");

    return <Navigate to="/login" replace />;
  }

  const role = currentUser.role;

  const roleHome = role === "staff" ? "/staff/dashboard" : "/admin/dashboard";

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleHome} replace />;
  }

  if (role === "manager") {
    const allowedPath = MANAGER_ALLOWED_PATHS.some(
      (path) =>
        location.pathname === path || location.pathname.startsWith(`${path}/`),
    );

    if (!allowedPath) {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return <Outlet />;
}

export default ProtectedRoute;
