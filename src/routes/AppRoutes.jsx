
import { Routes, Route, Navigate } from "react-router-dom";

import WelcomePage from "../pages/public/WelcomePage";
import LoginPage from "../pages/public/LoginPage";
import SignUpPage from "../pages/public/SignUpPage";
import ResetPasswordPage from "../pages/public/ResetPasswordPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";

import AdminLayout from "../Layouts/AdminLayout";
import OrdersPage from "../pages/admin/OrdersPage";
import AllOrdersPage from "../pages/admin/AllOrdersPage";
import NewOrderPage from "../pages/admin/NewOrderPage";
import OrderDetailsPage from "../pages/admin/OrderDetailsPage";
import EditOrderPage from "../pages/admin/EditOrderPage";
import OrderTrackingPage from "../pages/admin/OrderTrackingPage";
import ReturnsPage from "../pages/admin/ReturnsPage";

// Dashboard
import AdminDashboard from "../pages/admin/AdminDashboard";

// Dress Management
import DressManagement from "../pages/admin/DressManagement";
import AddDress from "../pages/admin/AddDress";
import DressDetails from "../pages/admin/DressDetails";
import EditDress from "../pages/admin/EditDress";

// Inventory and Categories
import InventoryPage from "../pages/admin/InventoryPage";
import CategoriesPage from "../pages/admin/CategoriesPage";

// Reservations & Rentals
import RentalsPage from "../pages/admin/RentalsPage";
import NewReservation from "../pages/admin/NewReservation";
import RentalDetailsPage from "../pages/admin/RentalDetailsPage";
import EditRental from "../pages/admin/EditRental";
import RentalCalendarPage from "../pages/admin/RentalCalendarPage";

// Customer Management
import CustomersPage from "../pages/admin/CustomersPage";
import CustomerAnalyticsPage from "../pages/admin/CustomerAnalyticsPage";
import AddCustomerPage from "../pages/admin/AddCustomerPage";
import CustomerDetailsPage from "../pages/admin/CustomerDetailsPage";
import EditCustomerPage from "../pages/admin/EditCustomerPage";

// Reports & Analytics
import ReportsPage from "../pages/admin/ReportsPage";
import TopSellingPage from "../pages/admin/TopSellingPage";
import AllActivitiesPage from "../pages/admin/AllActivitiesPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<WelcomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignUpPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* Admin Layout */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Dashboard */}
        <Route path="dashboard" element={<AdminDashboard />} />

        {/* Dress Management */}
        <Route path="dresses" element={<DressManagement />} />
        <Route path="dresses/add" element={<AddDress />} />
        <Route path="dresses/:id/edit" element={<EditDress />} />
        <Route path="dresses/:id" element={<DressDetails />} />

        {/* Inventory Management */}
        <Route path="inventory" element={<InventoryPage />} />

        {/* Categories */}
        <Route path="categories" element={<CategoriesPage />} />

        {/* Reservations & Rentals */}
        <Route path="rentals" element={<RentalsPage />} />
        <Route path="rentals/new" element={<NewReservation />} />
        <Route path="rentals/calendar" element={<RentalCalendarPage />} />
        <Route path="rentals/:id/edit" element={<EditRental />} />
        <Route path="rentals/:id" element={<RentalDetailsPage />} />

        {/* Customer Management */}
        <Route path="customers/analytics" element={<CustomerAnalyticsPage />} />
        <Route path="customers/add" element={<AddCustomerPage />} />
        <Route path="customers/:id/edit" element={<EditCustomerPage />} />
        <Route path="customers/:id" element={<CustomerDetailsPage />} />
        <Route path="customers" element={<CustomersPage />} />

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
        <Route path="ai-assistant" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="staff" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="notifications" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="settings" element={<Navigate to="/admin/dashboard" replace />} />

      </Route>

      {/* Unknown Pages */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;









