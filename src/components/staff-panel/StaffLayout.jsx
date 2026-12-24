import { useState } from "react";
import { Outlet } from "react-router-dom";

import StaffSidebar from "./StaffSidebar";
import StaffNavbar from "./StaffNavbar";

export default function StaffLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Sidebar */}
      <StaffSidebar open={open} onClose={() => setOpen(false)} />

      {/* Main Layout */}
      <div className="min-h-screen lg:pl-[273px]">
        {/* Fixed Navbar */}
        <StaffNavbar onMenu={() => setOpen(true)} />

        {/* Page Content */}
        <main
          className="
            mx-auto
            w-full
            max-w-[1600px]
            p-4
            pt-[74px]
            sm:p-6
            sm:pt-[82px]
            lg:p-8
            lg:pt-[90px]
          "
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
