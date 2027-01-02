import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="relative min-h-screen w-full overflow-x-hidden transition-colors duration-300"
      style={{
        backgroundColor: "var(--background)",
        color: "var(--heading)",
      }}
    >
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Layout */}
      <div className="min-h-screen min-w-0 lg:ml-[145px]">
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Main Content Area */}
        <main
          className="relative flex min-h-screen flex-col transition-colors duration-300"
          style={{
            paddingTop: "30px",
          }}
        >
          {/* Subtle Background Decoration */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-[360px] w-[360px] rounded-full opacity-[0.07] blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--champagne), transparent 70%)",
            }}
          />

          {/* Page Container */}
          <div className="relative mx-auto flex w-full max-w-[1800px] flex-1 flex-col px-4 pb-5 pt-2 sm:px-6 sm:pb-6 sm:pt-3 xl:px-9 2xl:px-11">
            {/* Page Content */}
            <div className="min-w-0 flex-1">
              <Outlet />
            </div>

            {/* Luxury Footer */}
            <footer
              className="mt-12 border-t pt-6 transition-colors duration-300 sm:mt-16 sm:pt-7"
              style={{
                borderColor: "var(--border)",
              }}
            >
              <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
                {/* Copyright */}
                <p
                  className="text-center text-[11px] font-medium tracking-wide sm:text-left"
                  style={{ color: "var(--text-secondary)" }}
                >
                  © 2027{" "}
                  <span
                    className="font-bold tracking-wide"
                    style={{ color: "var(--primary)" }}
                  >
                    SmartStock AI
                  </span>
                  <span className="mx-1.5 opacity-50">·</span>
                  All rights reserved.
                </p>

                {/* Brand Slogan */}
                <div className="flex items-center gap-2">
                  <span
                    className="h-px w-7"
                    style={{ backgroundColor: "var(--champagne)" }}
                  />

                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Elegance in Every Detail
                  </p>

                  <span
                    className="h-px w-7"
                    style={{ backgroundColor: "var(--champagne)" }}
                  />
                </div>
              </div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
