import { useState } from "react";
import { Outlet } from "react-router-dom";
import StaffSidebar from "./StaffSidebar";
import StaffNavbar from "./StaffNavbar";
export default function StaffLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <StaffSidebar open={open} onClose={() => setOpen(false)} />
      <div className="min-h-screen lg:pl-64">
        <StaffNavbar onMenu={() => setOpen(true)} />
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
