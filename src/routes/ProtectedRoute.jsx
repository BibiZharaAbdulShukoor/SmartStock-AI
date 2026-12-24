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

    const sessionUser = JSON.parse(rawUser);
    const users = JSON.parse(
      localStorage.getItem("smartstock_users") || "[]"
    );

    if (!Array.isArray(users)) return null;

    const account = users.find((user) => {
      const sameId =
        user.id != null &&
        sessionUser.id != null &&
        String(user.id) === String(sessionUser.id);

      const sameEmail =
        user.email?.toLowerCase() ===
        sessionUser.email?.toLowerCase();

      return sameId || sameEmail;
    });

    if (!account) return null;

    const status = String(account.status || "Active").toLowerCase();

    if (status !== "active") return null;

    return {
      ...sessionUser,
      id: account.id,
      email: account.email,
      role: String(account.role || sessionUser.role || "").toLowerCase(),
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

  const roleHome = role === "staff"
    ? "/staff/dashboard"
    : "/admin/dashboard";

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={roleHome} replace />;
  }

  if (role === "manager") {
    const allowedPath = MANAGER_ALLOWED_PATHS.some(
      (path) =>
        location.pathname === path ||
        location.pathname.startsWith(`${path}/`)
    );

    if (!allowedPath) {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  return <Outlet />;
}

export default ProtectedRoute;
