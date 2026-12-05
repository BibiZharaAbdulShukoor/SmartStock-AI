import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import SignUpPage from "../pages/public/SignUpPage";

import AdminLayout from "../Layouts/AdminLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import DressesPage from "../pages/admin/DressesPage";
import InventoryPage from "../pages/admin/InventoryPage";
import CategoriesPage from "../pages/admin/CategoriesPage";
import CustomersPage from "../pages/admin/CustomersPage";
import RentalsPage from "../pages/admin/RentalsPage";
import OrdersPage from "../pages/admin/OrdersPage";
import ReportsPage from "../pages/admin/ReportsPage";
import AIAssistantPage from "../pages/admin/AIAssistantPage";
import StaffPage from "../pages/admin/StaffPage";
import NotificationsPage from "../pages/admin/NotificationsPage";
import SettingsPage from "../pages/admin/SettingsPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage"

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Admin Layout */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />

        <Route path="dresses" element={<DressesPage />} />

        <Route path="inventory" element={<InventoryPage />} />

        <Route path="categories" element={<CategoriesPage />} />

        <Route path="customers" element={<CustomersPage />} />

        <Route path="rentals" element={<RentalsPage />} />

        <Route path="orders" element={<OrdersPage />} />

        <Route path="reports" element={<ReportsPage />} />

        <Route path="ai-assistant" element={<AIAssistantPage />} />

        <Route path="staff" element={<StaffPage />} />

        <Route path="notifications" element={<NotificationsPage />} />

        <Route path="settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
