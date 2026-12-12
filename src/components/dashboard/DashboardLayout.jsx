import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import dashboardBG from "../../assets/images/dashboard-overview-bg.png";

function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div
      className="min-h-screen w-full transition-colors duration-300"
      style={{
        backgroundColor: "var(--background)",
        backgroundImage: `
          linear-gradient(
            var(--dashboard-overlay),
            var(--dashboard-overlay)
          ),
          url(${dashboardBG})
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="min-h-screen min-w-0 lg:ml-[273px]">
        {/* Navbar */}
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        {/* Dashboard Content */}
        <main
          className="transition-colors duration-300"
          style={{
            width: "100%",
            minHeight: "100vh",
            paddingTop: "52px",
            boxSizing: "border-box",
            backgroundColor: "transparent",
          }}
        >
          <div
            style={{
              width: "100%",
              padding: "20px 28px",
              boxSizing: "border-box",
            }}
          >
            <div className="flex min-h-[calc(100vh-72px)] flex-col">
              <div className="flex-1">
                <Outlet />
              </div>

              {/* Footer */}
              <footer
                className="mt-8 rounded-2xl border px-6 py-6 transition-colors duration-300"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                  boxShadow: "var(--shadow)",
                }}
              >
                <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
                  <p
                    className="text-xs font-medium"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    © 2026{" "}
                    <span
                      className="font-semibold"
                      style={{ color: "var(--primary)" }}
                    >
                      SmartStock AI
                    </span>
                    . All rights reserved.
                  </p>

                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Elegance in Every Detail
                  </p>
                </div>
              </footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
