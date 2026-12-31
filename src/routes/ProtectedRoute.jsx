import { Navigate, Outlet, useLocation } from "react-router-dom";

const MANAGER_ALLOWED_PATHS = [
  "/admin/dashboard",
  "/admin/dresses",
  "/admin/inventory",
  "/admin/orders",
  "/admin/rentals",
  "/admin/customers",
];

// =====================================
// READ CURRENT USER FROM SESSION
// =====================================
function readCurrentUser() {
  try {
    const rawUser = sessionStorage.getItem("smartstock_current_user");

    if (!rawUser) {
      return null;
    }

    const currentUser = JSON.parse(rawUser);

    if (!currentUser?.id || !currentUser?.role) {
      return null;
    }

    const role = String(currentUser.role).toLowerCase();
    const status = String(currentUser.status || "").toLowerCase();

    if (status !== "active") {
      return null;
    }

    if (!["admin", "manager", "staff", "user"].includes(role)) {
      return null;
    }

    return {
      ...currentUser,
      role,
      status,
    };
  } catch (error) {
    console.error("ProtectedRoute user parsing error:", error);
    sessionStorage.removeItem("smartstock_current_user");
    return null;
  }
}

// =====================================
// GET ROLE HOME
// =====================================
function getRoleHome(role) {
  switch (String(role || "").toLowerCase()) {
    case "admin":
    case "manager":
      return "/admin/dashboard";

    case "staff":
      return "/staff/dashboard";

    case "user":
      return "/user/coming-soon";

    default:
      return "/login";
  }
}

// =====================================
// PROTECTED ROUTE
// =====================================
function ProtectedRoute({ allowedRoles }) {
  const location = useLocation();
  const currentUser = readCurrentUser();

  // Remove old persistent login storage.
  localStorage.removeItem("smartstock_current_user");

  // ================= AUTHENTICATION =================
  if (!currentUser) {
    sessionStorage.removeItem("smartstock_current_user");

    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const role = currentUser.role;
  const roleHome = getRoleHome(role);

  // ================= ROLE PERMISSION =================
  const normalizedAllowedRoles = allowedRoles?.map((allowedRole) =>
    String(allowedRole).toLowerCase(),
  );

  if (normalizedAllowedRoles && !normalizedAllowedRoles.includes(role)) {
    return <Navigate to={roleHome} replace />;
  }

  // ================= MANAGER PERMISSION =================
  if (role === "manager") {
    const allowedPath = MANAGER_ALLOWED_PATHS.some(
      (path) =>
        location.pathname === path || location.pathname.startsWith(`${path}/`),
    );

    if (!allowedPath) {
      return <Navigate to="/admin/dashboard" replace />;
    }
  }

  // ================= ACCESS GRANTED =================
  return <Outlet />;
}

export default ProtectedRoute;
