import { Routes, Route, Navigate } from "react-router-dom";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";

import AdminLayout from "../Layouts/AdminLayout";

import AdminDashboard from "../pages/admin/AdminDashboard";
import DressManagement from "../pages/admin/DressManagement";
import AddDress from "../pages/admin/AddDress";
import DressDetails from "../pages/admin/DressDetails";
import EditDress from "../pages/admin/EditDress";

// Categories Management
import CategoriesPage from "../pages/admin/CategoriesPage";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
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

        {/* Categories Management */}
        <Route path="categories" element={<CategoriesPage />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
