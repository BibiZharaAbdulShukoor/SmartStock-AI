import { Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

// Staff Layout
import StaffLayout from "../components/staff-panel/StaffLayout";

// Staff Panel Pages
import StaffDashboard from "../pages/staff/StaffDashboard";
import MyTasksPage from "../pages/staff/MyTasksPage";
import MyOrdersPage from "../pages/staff/MyOrdersPage";
import MyRentalsPage from "../pages/staff/MyRentalsPage";
import MyCustomersPage from "../pages/staff/MyCustomersPage";
import MyNotificationsPage from "../pages/staff/MyNotificationsPage";
import MyPerformancePage from "../pages/staff/MyPerformancePage";
import MyProfilePage from "../pages/staff/MyProfilePage";
import StaffSettingsPage from "../pages/staff/StaffSettingsPage";
import DressesCatalogPage from "../pages/staff/DressesCatalogPage";

// Admin Staff Management Pages
import StaffPage from "../pages/admin/StaffPage";
import StaffDetailsPage from "../pages/admin/StaffDetailsPage";
import PermissionsPage from "../pages/admin/PermissionsPage";
import StaffActivityPage from "../pages/admin/StaffActivityPage";

export const StaffRoutes = (
  <>
    {/* Staff-only Routes */}
    <Route element={<ProtectedRoute allowedRoles={["staff"]} />}>
      <Route path="/staff" element={<StaffLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dresses-catalog" element={<DressesCatalogPage />} />
        <Route path="dashboard" element={<StaffDashboard />} />
        <Route path="tasks" element={<MyTasksPage />} />
        <Route path="orders" element={<MyOrdersPage />} />
        <Route path="rentals" element={<MyRentalsPage />} />
        <Route path="customers" element={<MyCustomersPage />} />
        <Route path="notifications" element={<MyNotificationsPage />} />
        <Route path="performance" element={<MyPerformancePage />} />
        <Route path="profile" element={<MyProfilePage />} />
        <Route path="settings" element={<StaffSettingsPage />} />
      </Route>
    </Route>

    {/* Admin-only Staff Management */}
    <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
      <Route path="/admin/staff" element={<StaffPage />} />
      <Route path="/admin/staff/permissions" element={<PermissionsPage />} />
      <Route path="/admin/staff/activity" element={<StaffActivityPage />} />
      <Route path="/admin/staff/:id" element={<StaffDetailsPage />} />
    </Route>
  </>
);
