import { Route, Navigate } from "react-router-dom";

import StaffLayout from "../components/staff-panel/StaffLayout";

import StaffDashboard from "../pages/staff/StaffDashboard";
import MyTasksPage from "../pages/staff/MyTasksPage";
import MyOrdersPage from "../pages/staff/MyOrdersPage";
import MyRentalsPage from "../pages/staff/MyRentalsPage";
import MyCustomersPage from "../pages/staff/MyCustomersPage";
import MyNotificationsPage from "../pages/staff/MyNotificationsPage";
import MyPerformancePage from "../pages/staff/MyPerformancePage";
import MyProfilePage from "../pages/staff/MyProfilePage";
import StaffSettingsPage from "../pages/staff/StaffSettingsPage";

export const StaffRoutes = (
  <Route path="/staff" element={<StaffLayout />}>
    <Route index element={<Navigate to="dashboard" replace />} />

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
);
