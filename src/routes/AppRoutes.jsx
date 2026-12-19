import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import SignUpPage from "../pages/public/SignUpPage";
import ResetPasswordPage from "../pages/public/ResetPasswordPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";

// Admin Layout
import AdminLayout from "../Layouts/AdminLayout";
import OrdersPage from "../pages/admin/OrdersPage";
import AllOrdersPage from "../pages/admin/AllOrdersPage";
import NewOrderPage from "../pages/admin/NewOrderPage";
import OrderDetailsPage from "../pages/admin/OrderDetailsPage";
import EditOrderPage from "../pages/admin/EditOrderPage";
import OrderTrackingPage from "../pages/admin/OrderTrackingPage";
import ReturnsPage from "../pages/admin/ReturnsPage";
// Settings
import SettingsPage from "../pages/admin/SettingsPage";
import SystemLogsPage from "../pages/admin/SystemLogsPage";
import ActiveSessionsPage from "../pages/admin/ActiveSessionsPage";

// Dashboard
import AdminDashboard from "../pages/admin/AdminDashboard";

// Dress Management
import DressManagement from "../pages/admin/DressManagement";
import AddDress from "../pages/admin/AddDress";
import DressDetails from "../pages/admin/DressDetails";
import EditDress from "../pages/admin/EditDress";

// Inventory Management
import InventoryPage from "../pages/admin/InventoryPage";
import CategoriesPage from "../pages/admin/CategoriesPage";
import StockDetailsPage from "../pages/admin/StockDetailsPage";
import CategoryListPage from "../pages/admin/CategoryListPage";
// Reservations & Rentals
import RentalsPage from "../pages/admin/RentalsPage";
import NewReservation from "../pages/admin/NewReservation";
import RentalDetailsPage from "../pages/admin/RentalDetailsPage";
import EditRental from "../pages/admin/EditRental";
import RentalCalendarPage from "../pages/admin/RentalCalendarPage";

// Customer Management
import CustomersPage from "../pages/admin/CustomersPage";
import AllCustomersPage from "../pages/admin/AllCustomersPage";
import ArchivedCustomersPage from "../pages/admin/ArchivedCustomersPage";
import CustomerAnalyticsPage from "../pages/admin/CustomerAnalyticsPage";
import AddCustomerPage from "../pages/admin/AddCustomerPage";
import CustomerDetailsPage from "../pages/admin/CustomerDetailsPage";
import EditCustomerPage from "../pages/admin/EditCustomerPage";

// Reports & Analytics
import ReportsPage from "../pages/admin/ReportsPage";
import TopSellingPage from "../pages/admin/TopSellingPage";
import AllActivitiesPage from "../pages/admin/AllActivitiesPage";

// AI Assistant
import AIAssistantPage from "../pages/admin/AIAssistantPage";

// Staff Management
import StaffPage from "../pages/admin/StaffPage";
import StaffDetailsPage from "../pages/admin/StaffDetailsPage";
import PermissionsPage from "../pages/admin/PermissionsPage";
import StaffActivityPage from "../pages/admin/StaffActivityPage";

// Notifications
import NotificationsPage from "../pages/admin/NotificationsPage";
import NotificationSettingsPage from "../pages/admin/NotificationSettingsPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Admin Layout */}
      <Route path="/admin" element={<AdminLayout />}>
        {/* Dashboard */}
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* Settings */}
        <Route path="settings" element={<SettingsPage />} />
        <Route path="settings/logs" element={<SystemLogsPage />} />
        <Route path="settings/sessions" element={<ActiveSessionsPage />} />

        {/* Dress Management */}
        <Route path="dresses" element={<DressManagement />} />
        <Route path="dresses/add" element={<AddDress />} />
        <Route path="dresses/:id/edit" element={<EditDress />} />
        <Route path="dresses/:id" element={<DressDetails />} />

        {/* Inventory Management */}
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="inventory/stock-details" element={<StockDetailsPage />} />
        <Route
          path="inventory/stock-details/:id"
          element={<StockDetailsPage />}
        />

        {/* Categories */}
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="categories/list" element={<CategoryListPage />} />

        {/* Reservations & Rentals */}
        <Route path="rentals" element={<RentalsPage />} />
        <Route path="rentals/new" element={<NewReservation />} />
        <Route path="rentals/calendar" element={<RentalCalendarPage />} />
        <Route path="rentals/:id/edit" element={<EditRental />} />
        <Route path="rentals/:id" element={<RentalDetailsPage />} />

        {/* Customer Management */}
        <Route path="customers/analytics" element={<CustomerAnalyticsPage />} />
        <Route path="customers/add" element={<AddCustomerPage />} />
        <Route path="customers/list" element={<AllCustomersPage />} />
        <Route path="customers/archived" element={<ArchivedCustomersPage />} />
        <Route path="customers/:id/edit" element={<EditCustomerPage />} />
        <Route path="customers/:id" element={<CustomerDetailsPage />} />
        <Route path="customers" element={<CustomersPage />} />

        {/* Orders */}
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/new" element={<NewOrderPage />} />
        <Route path="orders/all" element={<AllOrdersPage />} />
        <Route path="orders/returns" element={<ReturnsPage />} />
        <Route path="orders/:id/edit" element={<EditOrderPage />} />
        <Route path="orders/:id/tracking" element={<OrderTrackingPage />} />
        <Route path="orders/:id" element={<OrderDetailsPage />} />

        {/* Reports */}

        {/* Reports & Analytics */}
        <Route path="reports" element={<ReportsPage />} />
        <Route path="reports/top-selling" element={<TopSellingPage />} />
        <Route path="reports/activities" element={<AllActivitiesPage />} />

        {/* Temporary Routes for Pages Not Implemented Yet */}
        <Route path="orders/new" element={<NewOrderPage />} />
        <Route path="orders/all" element={<AllOrdersPage />} />
        <Route path="orders/:id/tracking" element={<OrderTrackingPage />} />
        <Route path="orders/returns" element={<ReturnsPage />} />
        <Route path="orders/:id/edit" element={<EditOrderPage />} />
        <Route path="orders/:id" element={<OrderDetailsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route
          path="ai-assistant"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route
          path="staff"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route
          path="notifications"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route
          path="settings"
          element={<Navigate to="/admin/dashboard" replace />}
        />

        {/* Staff Management */}
        <Route path="staff" element={<StaffPage />} />
        <Route path="staff/permissions" element={<PermissionsPage />} />
        <Route path="staff/activity" element={<StaffActivityPage />} />
        <Route path="staff/:id" element={<StaffDetailsPage />} />

        {/* AI Assistant */}
        <Route path="ai-assistant" element={<AIAssistantPage />} />

        {/* Notifications */}
        <Route path="notifications" element={<NotificationsPage />} />
        <Route
          path="notifications/settings"
          element={<NotificationSettingsPage />}
        />
      </Route>

      {/* Unknown Pages */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;

