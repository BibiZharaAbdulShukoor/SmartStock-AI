import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, db } from "../firebase/firebase";

// ================= PUBLIC PAGES =================
import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import ResetPasswordPage from "../pages/public/ResetPasswordPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";

// ================= ADMIN LAYOUT =================
import AdminLayout from "../Layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

// ================= DASHBOARD =================
import AdminDashboard from "../pages/admin/AdminDashboard";

// ================= ADMIN PROFILE =================
import AdminProfilePage from "../pages/admin/AdminProfilePage";

// ================= ORDERS MANAGEMENT =================
import OrdersPage from "../pages/admin/OrdersPage";
import AllOrdersPage from "../pages/admin/AllOrdersPage";
import NewOrderPage from "../pages/admin/NewOrderPage";
import OrderDetailsPage from "../pages/admin/OrderDetailsPage";
import EditOrderPage from "../pages/admin/EditOrderPage";
import OrderTrackingPage from "../pages/admin/OrderTrackingPage";
import ReturnsPage from "../pages/admin/ReturnsPage";

// ================= DRESS MANAGEMENT =================
import DressManagement from "../pages/admin/DressManagement";
import AddDress from "../pages/admin/AddDress";
import DressDetails from "../pages/admin/DressDetails";
import EditDress from "../pages/admin/EditDress";

// ================= INVENTORY MANAGEMENT =================
import InventoryPage from "../pages/admin/InventoryPage";
import StockDetailsPage from "../pages/admin/StockDetailsPage";

// ================= CATEGORIES MANAGEMENT =================
import CategoriesPage from "../pages/admin/CategoriesPage";
import CategoryListPage from "../pages/admin/CategoryListPage";

// ================= RENTALS MANAGEMENT =================
import RentalsPage from "../pages/admin/RentalsPage";
import NewReservation from "../pages/admin/NewReservation";
import RentalDetailsPage from "../pages/admin/RentalDetailsPage";
import EditRental from "../pages/admin/EditRental";
import RentalCalendarPage from "../pages/admin/RentalCalendarPage";

// ================= CUSTOMER MANAGEMENT =================
import CustomersPage from "../pages/admin/CustomersPage";
import AllCustomersPage from "../pages/admin/AllCustomersPage";
import ArchivedCustomersPage from "../pages/admin/ArchivedCustomersPage";
import CustomerAnalyticsPage from "../pages/admin/CustomerAnalyticsPage";
import AddCustomerPage from "../pages/admin/AddCustomerPage";
import CustomerDetailsPage from "../pages/admin/CustomerDetailsPage";
import EditCustomerPage from "../pages/admin/EditCustomerPage";

// ================= REPORTS =================
import ReportsPage from "../pages/admin/ReportsPage";
import TopSellingPage from "../pages/admin/TopSellingPage";
import AllActivitiesPage from "../pages/admin/AllActivitiesPage";

// ================= AI ASSISTANT =================
import AIAssistantPage from "../pages/admin/AIAssistantPage";

// ================= NOTIFICATIONS =================
import NotificationsPage from "../pages/admin/NotificationsPage";
import NotificationSettingsPage from "../pages/admin/NotificationSettingsPage";

// ================= STAFF ROUTES =================
import { StaffPanelRoutes, AdminStaffRoutes } from "./StaffRoute";

// =====================================
// REDIRECT LOGGED-IN USERS FROM LOGIN
// =====================================
function LoginRedirect() {
  const location = useLocation();
  const isStaffLogout =
    new URLSearchParams(location.search).get("logout") === "staff";

  const [loading, setLoading] = useState(!isStaffLogout);
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    if (isStaffLogout) {
      setLoading(false);
      setRedirectPath(null);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setRedirectPath(null);
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
          setRedirectPath(null);
          setLoading(false);
          return;
        }

        const userData = userSnap.data();
        const role = userData.role;
        const status = userData.status;

        if (status !== "active") {
          setRedirectPath(null);
          setLoading(false);
          return;
        }

        if (role === "admin" || role === "manager") {
          setRedirectPath("/admin/dashboard");
        } else if (role === "staff") {
          setRedirectPath("/staff/dashboard");
        } else {
          setRedirectPath(null);
        }
      } catch (error) {
        console.error("Login redirect error:", error);
        setRedirectPath(null);
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [isStaffLogout]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8F3]">
        <p className="text-[#5F6F5C] font-medium">Checking login...</p>
      </div>
    );
  }

  if (redirectPath) {
    return <Navigate to={redirectPath} replace />;
  }

  return <LoginPage />;
}

// =====================================
// APP ROUTES
// =====================================
function AppRoutes() {
  return (
    <Routes>
      {/* ================= PUBLIC ROUTES ================= */}

      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={<LoginRedirect />} />

      <Route path="/reset-password" element={<ResetPasswordPage />} />

      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* ================= ADMIN ROUTES ================= */}

      <Route element={<ProtectedRoute allowedRoles={["admin", "manager"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          {/* Dashboard */}

          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />

          {/* ================= ADMIN PROFILE ================= */}

          <Route path="profile" element={<AdminProfilePage />} />

          {/* ================= DRESS MANAGEMENT ================= */}

          <Route path="dresses" element={<DressManagement />} />

          <Route path="dress-catalog" element={<DressManagement />} />

          <Route path="dresses/add" element={<AddDress />} />

          <Route path="dresses/:id/edit" element={<EditDress />} />

          <Route path="dresses/:id" element={<DressDetails />} />

          {/* ================= INVENTORY ================= */}

          <Route path="inventory" element={<InventoryPage />} />

          <Route
            path="inventory/stock-details"
            element={<StockDetailsPage />}
          />

          <Route
            path="inventory/stock-details/:id"
            element={<StockDetailsPage />}
          />

          {/* ================= CATEGORIES ================= */}

          <Route path="categories" element={<CategoriesPage />} />

          <Route path="categories/list" element={<CategoryListPage />} />

          {/* ================= RENTALS ================= */}

          <Route path="rentals" element={<RentalsPage />} />

          <Route path="rentals/new" element={<NewReservation />} />

          <Route path="rentals/calendar" element={<RentalCalendarPage />} />

          <Route path="rentals/:id/edit" element={<EditRental />} />

          <Route path="rentals/:id" element={<RentalDetailsPage />} />

          {/* ================= CUSTOMERS ================= */}

          <Route path="customers" element={<CustomersPage />} />

          <Route
            path="customers/analytics"
            element={<CustomerAnalyticsPage />}
          />

          <Route path="customers/add" element={<AddCustomerPage />} />

          <Route path="customers/list" element={<AllCustomersPage />} />

          <Route
            path="customers/archived"
            element={<ArchivedCustomersPage />}
          />

          <Route path="customers/:id/edit" element={<EditCustomerPage />} />

          <Route path="customers/:id" element={<CustomerDetailsPage />} />

          {/* ================= ORDERS ================= */}

          <Route path="orders" element={<OrdersPage />} />

          <Route path="orders/all" element={<AllOrdersPage />} />

          <Route path="orders/new" element={<NewOrderPage />} />

          <Route path="orders/returns" element={<ReturnsPage />} />

          <Route path="orders/:id/tracking" element={<OrderTrackingPage />} />

          <Route path="orders/:id/edit" element={<EditOrderPage />} />

          <Route path="orders/:id" element={<OrderDetailsPage />} />

          {/* ================= REPORTS ================= */}

          <Route path="reports" element={<ReportsPage />} />

          <Route path="reports/top-selling" element={<TopSellingPage />} />

          <Route path="reports/activities" element={<AllActivitiesPage />} />

          {/* ================= AI ASSISTANT ================= */}

          <Route path="ai-assistant" element={<AIAssistantPage />} />

          {/* ================= NOTIFICATIONS ================= */}

          <Route path="notifications" element={<NotificationsPage />} />

          <Route
            path="notifications/settings"
            element={<NotificationSettingsPage />}
          />

          {/* ================= ADMIN STAFF MANAGEMENT ================= */}

          {AdminStaffRoutes}
        </Route>
      </Route>

      {/* ================= STAFF PANEL ================= */}

      {StaffPanelRoutes}

      {/* ================= UNKNOWN ROUTES ================= */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
