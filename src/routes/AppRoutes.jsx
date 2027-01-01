import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

import { auth, authPersistence, db } from "../firebase/firebase";

// ================= PUBLIC PAGES =================
import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import SignUpPage from "../pages/public/SignUpPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";
import UserComingSoonPage from "../pages/public/UserComingSoonPage";

// ================= ADMIN LAYOUT =================
import AdminLayout from "../Layouts/AdminLayout";
import ProtectedRoute from "./ProtectedRoute";

// ================= DASHBOARD =================
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminAIAssistantPage from "../pages/admin/AdminAIAssistantPage";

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

// ================= NOTIFICATIONS =================
import NotificationsPage from "../pages/admin/NotificationsPage";
import NotificationSettingsPage from "../pages/admin/NotificationSettingsPage";

// ================= STAFF ROUTES =================
import { StaffPanelRoutes, AdminStaffRoutes } from "./StaffRoute";

// =====================================
// ROLE REDIRECT HELPER
// =====================================
function getRoleRedirect(role) {
  const normalizedRole = String(role || "").toLowerCase();

  if (normalizedRole === "admin" || normalizedRole === "manager") {
    return "/admin/dashboard";
  }

  if (normalizedRole === "staff") {
    return "/staff/dashboard";
  }

  if (normalizedRole === "user") {
    return "/user/coming-soon";
  }

  return null;
}

// =====================================
// GET FIRESTORE USER PROFILE
// =====================================
async function getCurrentUserProfile(firebaseUser) {
  if (!firebaseUser) {
    return null;
  }

  const userRef = doc(db, "users", firebaseUser.uid);
  const userSnapshot = await getDoc(userRef);

  if (!userSnapshot.exists()) {
    return null;
  }

  const profile = userSnapshot.data();

  const role = String(profile.role || "").toLowerCase();
  const status = String(profile.status || "").toLowerCase();

  if (status !== "active") {
    return null;
  }

  if (!["admin", "manager", "staff", "user"].includes(role)) {
    return null;
  }

  const currentUser = {
    id: firebaseUser.uid,
    name: profile.fullName || profile.name || "SmartStock User",
    fullName: profile.fullName || profile.name || "SmartStock User",
    email: firebaseUser.email || profile.email || "",
    role,
    status,
  };

  sessionStorage.setItem(
    "smartstock_current_user",
    JSON.stringify(currentUser),
  );

  // Remove any old persistent user session.
  localStorage.removeItem("smartstock_current_user");

  return currentUser;
}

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

    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!isMounted) {
        return;
      }

      if (!firebaseUser) {
        sessionStorage.removeItem("smartstock_current_user");
        localStorage.removeItem("smartstock_current_user");

        setRedirectPath(null);
        setLoading(false);
        return;
      }

      try {
        await authPersistence;

        const currentUser = await getCurrentUserProfile(firebaseUser);

        if (!isMounted) {
          return;
        }

        if (!currentUser) {
          setRedirectPath(null);
          setLoading(false);
          return;
        }

        const destination = getRoleRedirect(currentUser.role);

        setRedirectPath(destination);
      } catch (error) {
        console.error("Login redirect error:", error);

        if (isMounted) {
          setRedirectPath(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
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
// REDIRECT LOGGED-IN USERS FROM LANDING
// =====================================
function LandingRedirect() {
  const [loading, setLoading] = useState(true);
  const [redirectPath, setRedirectPath] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!isMounted) {
        return;
      }

      if (!firebaseUser) {
        sessionStorage.removeItem("smartstock_current_user");
        localStorage.removeItem("smartstock_current_user");

        setRedirectPath(null);
        setLoading(false);
        return;
      }

      try {
        await authPersistence;

        const currentUser = await getCurrentUserProfile(firebaseUser);

        if (!isMounted) {
          return;
        }

        if (!currentUser) {
          setRedirectPath(null);
          setLoading(false);
          return;
        }

        const destination = getRoleRedirect(currentUser.role);

        setRedirectPath(destination);
      } catch (error) {
        console.error("Landing redirect error:", error);

        if (isMounted) {
          setRedirectPath(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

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

  return <LandingPage />;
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

      <Route path="/signup" element={<SignUpPage />} />

      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* ================= ADMIN ROUTES ================= */}

      <Route element={<ProtectedRoute allowedRoles={["admin", "manager"]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          {/* Dashboard */}

          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />

          {/* AI Assistant */}

          <Route path="ai-assistant" element={<AdminAIAssistantPage />} />

          {/* Admin Profile */}

          <Route path="profile" element={<AdminProfilePage />} />

          {/* Dress Management */}

          <Route path="dresses" element={<DressManagement />} />

          <Route path="dress-catalog" element={<DressManagement />} />

          <Route path="dresses/add" element={<AddDress />} />

          <Route path="dresses/:id/edit" element={<EditDress />} />

          <Route path="dresses/:id" element={<DressDetails />} />

          {/* Inventory */}

          <Route path="inventory" element={<InventoryPage />} />

          <Route
            path="inventory/stock-details"
            element={<StockDetailsPage />}
          />

          <Route
            path="inventory/stock-details/:id"
            element={<StockDetailsPage />}
          />

          {/* Categories */}

          <Route path="categories" element={<CategoriesPage />} />

          <Route path="categories/list" element={<CategoryListPage />} />

          {/* Rentals */}

          <Route path="rentals" element={<RentalsPage />} />

          <Route path="rentals/new" element={<NewReservation />} />

          <Route path="rentals/calendar" element={<RentalCalendarPage />} />

          <Route path="rentals/:id/edit" element={<EditRental />} />

          <Route path="rentals/:id" element={<RentalDetailsPage />} />

          {/* Customers */}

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

          {/* Orders */}

          <Route path="orders" element={<OrdersPage />} />

          <Route path="orders/all" element={<AllOrdersPage />} />

          <Route path="orders/new" element={<NewOrderPage />} />

          <Route path="orders/returns" element={<ReturnsPage />} />

          <Route path="orders/:id/tracking" element={<OrderTrackingPage />} />

          <Route path="orders/:id/edit" element={<EditOrderPage />} />

          <Route path="orders/:id" element={<OrderDetailsPage />} />

          {/* Reports */}

          <Route path="reports" element={<ReportsPage />} />

          <Route path="reports/top-selling" element={<TopSellingPage />} />

          <Route path="reports/activities" element={<AllActivitiesPage />} />

          {/* Notifications */}

          <Route path="notifications" element={<NotificationsPage />} />

          <Route
            path="notifications/settings"
            element={<NotificationSettingsPage />}
          />

          {/* Admin Staff Management */}

          {AdminStaffRoutes}
        </Route>
      </Route>

      {/* ================= USER FRONTEND PLACEHOLDER ================= */}

      <Route element={<ProtectedRoute allowedRoles={["user"]} />}>
        <Route path="/user/coming-soon" element={<UserComingSoonPage />} />
      </Route>

      {/* ================= STAFF PANEL ================= */}

      {StaffPanelRoutes}

      {/* ================= UNKNOWN ROUTES ================= */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
