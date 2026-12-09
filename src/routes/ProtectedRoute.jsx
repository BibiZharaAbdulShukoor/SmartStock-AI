import { Navigate, Outlet } from "react-router-dom";

/*
|--------------------------------------------------------------------------
| SMARTSTOCK AI - PROTECTED ROUTE
|--------------------------------------------------------------------------
| Purpose:
| - Protect private application routes.
| - Check whether the user is logged in.
| - Redirect unauthorized users to the Login page.
|--------------------------------------------------------------------------
*/

function ProtectedRoute() {
  // Get current user from LocalStorage or SessionStorage
  const currentUser =
    localStorage.getItem("smartstock_current_user") ||
    sessionStorage.getItem("smartstock_current_user");

  // Redirect users who are not logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Allow logged-in users to access protected pages
  return <Outlet />;
}

export default ProtectedRoute;
