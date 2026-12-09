import { Routes, Route, Navigate } from "react-router-dom";

// Staff Layout
import StaffLayout from "../Layouts/StaffLayout";

function StaffRoute() {
  return (
    <Routes>
      <Route path="/" element={<StaffLayout />}>
        {/* Default Staff Route */}
        <Route index element={<Navigate to="dashboard" replace />} />

        {/* Staff Pages */}

        {/* Unknown Staff Routes */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default StaffRoute;
