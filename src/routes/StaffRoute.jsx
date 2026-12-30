import { Route, Navigate } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";

import StaffLayout from "../components/staff-panel/StaffLayout";

import StaffDashboard from "../pages/staff/StaffDashboard";
import MyTasksPage from "../pages/staff/MyTasksPage";
import MyOrdersPage from "../pages/staff/MyOrdersPage";
import MyRentalsPage from "../pages/staff/MyRentalsPage";
import StaffRentalCalendarPage from "../pages/staff/StaffRentalCalendarPage";
import MyCustomersPage from "../pages/staff/MyCustomersPage";
import StaffCustomerReportsPage from "../pages/staff/StaffCustomerReportsPage";
import MyNotificationsPage from "../pages/staff/MyNotificationsPage";
import MyPerformancePage from "../pages/staff/MyPerformancePage";
import MyProfilePage from "../pages/staff/MyProfilePage";
import StaffSettingsPage from "../pages/staff/StaffSettingsPage";
import DressesCatalogPage from "../pages/staff/DressesCatalogPage";
import StaffOrderCalendarPage from "../pages/staff/StaffOrderCalendarPage";
import StaffOrderReportsPage from "../pages/staff/StaffOrderReportsPage";

import StaffPage from "../pages/admin/StaffPage";
import StaffDetailsPage from "../pages/admin/StaffDetailsPage";
import PermissionsPage from "../pages/admin/PermissionsPage";
import StaffActivityPage from "../pages/admin/StaffActivityPage";

// ======================================
// STAFF PANEL ROUTES
// Staff role only - standalone StaffLayout
// ======================================

export const StaffPanelRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={["staff"]} />}>
      <Route path="/staff" element={<StaffLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<StaffDashboard />} />

        <Route path="dresses-catalog" element={<DressesCatalogPage />} />

        <Route path="tasks" element={<MyTasksPage />} />

        <Route path="orders" element={<MyOrdersPage />} />

        <Route path="orders/calendar" element={<StaffOrderCalendarPage />} />

        <Route path="orders/reports" element={<StaffOrderReportsPage />} />

        <Route path="rentals" element={<MyRentalsPage />} />
        <Route path="rentals/calendar" element={<StaffRentalCalendarPage />} />

        <Route path="customers" element={<MyCustomersPage />} />
        <Route path="customers/reports" element={<StaffCustomerReportsPage />} />

        <Route path="notifications" element={<MyNotificationsPage />} />

        <Route path="performance" element={<MyPerformancePage />} />

        <Route path="profile" element={<MyProfilePage />} />

        <Route path="settings" element={<StaffSettingsPage />} />
      </Route>
    </Route>
  </>
);

// ======================================
// ADMIN STAFF MANAGEMENT ROUTES
// Admin role only - inside AdminLayout
// ======================================

export const AdminStaffRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
      <Route path="staff" element={<StaffPage />} />

      <Route path="staff/permissions" element={<PermissionsPage />} />

      <Route path="staff/activity" element={<StaffActivityPage />} />

      <Route path="staff/:id" element={<StaffDetailsPage />} />
    </Route>
  </>
);

// Backward compatibility
export const StaffRoutes = StaffPanelRoutes;
