import {
  LayoutDashboard,
  Shirt,
  Boxes,
  Tags,
  Users,
  CalendarDays,
  ShoppingCart,
  ChartNoAxesColumnIncreasing,
  Sparkles,
  UserCog,
  Settings,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import logo from "../../assets/images/SmartStock-AI-Logo.png";
import dressImage from "../../assets/images/img4.jpeg";

const menuItems = [
  {
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Dresses",
    path: "/admin/dresses",
    icon: Shirt,
  },
  {
    title: "Inventory",
    path: "/admin/inventory",
    icon: Boxes,
  },
  {
    title: "Categories",
    path: "/admin/categories",
    icon: Tags,
  },
  {
    title: "Customers",
    path: "/admin/customers",
    icon: Users,
  },
  {
    title: "Rentals",
    path: "/admin/rentals",
    icon: CalendarDays,
  },
  {
    title: "Orders",
    path: "/admin/orders",
    icon: ShoppingCart,
  },
  {
    title: "Reports",
    path: "/admin/reports",
    icon: ChartNoAxesColumnIncreasing,
  },
  {
    title: "AI Assistant",
    path: "/admin/ai-assistant",
    icon: Sparkles,
  },
  {
    title: "Staff",
    path: "/admin/staff",
    icon: UserCog,
  },
  {
    title: "Settings",
    path: "/admin/settings",
    icon: Settings,
  },
];

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-[273px] flex-col border-r border-[#EDE3D0] bg-[#FFFAF6] transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:relative lg:h-auto lg:min-h-screen lg:shrink-0 lg:translate-x-0 lg:overflow-visible`}
      >
        {/* Logo */}
        <div className="relative flex h-[175px] shrink-0 items-center justify-center px-5">
          <img
            src={logo}
            alt="SmartStock AI"
            className="w-[175px] object-contain"
          />

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 rounded-lg p-2 text-[#51483F] transition hover:bg-[#F2E5D1] lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <div
          style={{
            padding: "12px 12px",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  style={{
                    margin: "0 8px",
                    padding: "0 16px",
                    minHeight: "46px",
                    width: "calc(100% - 16px)",
                    boxSizing: "border-box",
                  }}
                  className={({ isActive }) =>
                    `flex items-center gap-4 rounded-xl transition-all duration-200 ${
                      isActive
                        ? "bg-gradient-to-r from-[#DDA64D] to-[#C58B32] text-white shadow-sm"
                        : "text-[#38332E] hover:bg-[#F3E9D9] hover:text-[#B98735]"
                    }`
                  }
                >
                  <Icon size={22} strokeWidth={1.7} className="shrink-0" />

                  <span className="text-[15px] font-medium">{item.title}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Image */}
        <div
          className="mt-auto shrink-0 px-4 pb-5 pt-5"
          style={{ paddingLeft: "26px" }}
        >
          <div className="relative h-[300px] w-[200px] overflow-hidden rounded-xl">
            <img
              src={dressImage}
              alt="Elegant Dress Collection"
              className="h-full w-full object-cover object-top"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

            {/* Image Text */}
            <div className="absolute bottom-6 left-0 w-full text-center">
              <h3 className="font-serif text-2xl italic leading-tight text-[#F3E9D9]">
                Elegance
                <br />
                in Every Detail
              </h3>

              <div
                className="mx-auto mt-3 flex w-12 items-center"
                style={{
                  marginLeft: "auto",
                  marginRight: "auto",
                  marginTop: "12px",
                }}
              >
                <span className="h-[2px] flex-1 bg-[#F3E9D9]" />
                <span className="mx-1 h-1 w-1 rounded-full bg-[#F3E9D9]" />
                <span className="h-[2px] flex-1 bg-[#F3E9D9]" />
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
