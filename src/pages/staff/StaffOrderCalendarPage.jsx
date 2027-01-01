import { useCallback, useEffect, useMemo, useState } from "react";
import { CalendarDays, ArrowLeft, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import OrderStatusBadge from "../../components/staff-panel/orders/OrderStatusBadge";
import { getMyOrders } from "../../services/staffOrderService";

/* =========================================
   DATE HELPERS
========================================= */

const getToday = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getDeliveryDate = (order) => {
  const value =
    order.expectedDeliveryDate ||
    order.deliveryDate ||
    order.tracking?.estimatedDelivery ||
    "";

  if (!value) return "";

  // Supports YYYY-MM-DD and ISO date strings
  const match = String(value).match(/^(\d{4}-\d{2}-\d{2})/);

  if (match) return match[1];

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const formatDeliveryDate = (value) => {
  const [year, month, day] = value.split("-");

  const date = new Date(Number(year), Number(month) - 1, Number(day));

  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

/* =========================================
   EXCLUDED STATUSES
========================================= */

const EXCLUDED_STATUSES = ["completed", "cancelled", "returned"];

/* =========================================
   CALENDAR PAGE
========================================= */

export default function StaffOrderCalendarPage() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);

  /* =========================================
     REFRESH ORDERS
  ========================================= */

  const refreshOrders = useCallback(() => {
    try {
      const today = getToday();

      const assignedOrders = getMyOrders()
        .filter((order) => {
          const status = String(order.orderStatus || "")
            .trim()
            .toLowerCase();

          const deliveryDate = getDeliveryDate(order);

          // Remove completed, cancelled and returned orders
          if (EXCLUDED_STATUSES.includes(status)) {
            return false;
          }

          // Orders without a delivery date cannot appear
          if (!deliveryDate) {
            return false;
          }

          // Only today and future deliveries
          if (deliveryDate < today) {
            return false;
          }

          return true;
        })
        .sort((a, b) => {
          return getDeliveryDate(a).localeCompare(getDeliveryDate(b));
        });

      setOrders(assignedOrders);
    } catch (error) {
      console.error("Failed to load calendar orders:", error);
      setOrders([]);
    }
  }, []);

  /* =========================================
     LOAD AND LISTEN FOR UPDATES
  ========================================= */

  useEffect(() => {
    refreshOrders();

    window.addEventListener("smartstock-orders-updated", refreshOrders);

    window.addEventListener("storage", refreshOrders);

    // Refresh when returning to this page
    window.addEventListener("focus", refreshOrders);

    return () => {
      window.removeEventListener("smartstock-orders-updated", refreshOrders);

      window.removeEventListener("storage", refreshOrders);

      window.removeEventListener("focus", refreshOrders);
    };
  }, [refreshOrders]);

  /* =========================================
     GROUP ORDERS BY DELIVERY DATE
  ========================================= */

  const groupedOrders = useMemo(() => {
    const groups = {};

    orders.forEach((order) => {
      const deliveryDate = getDeliveryDate(order);

      if (!groups[deliveryDate]) {
        groups[deliveryDate] = [];
      }

      groups[deliveryDate].push(order);
    });

    return Object.entries(groups).sort(([dateA], [dateB]) =>
      dateA.localeCompare(dateB),
    );
  }, [orders]);

  /* =========================================
     RENDER
  ========================================= */

  return (
    <div className="space-y-5">
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <CalendarDays size={22} />
            </span>
            Orders Calendar
          </span>
        }
        subtitle="Delivery schedule for orders assigned to your staff account."
      />

      <button
        type="button"
        onClick={() => navigate("/staff/orders")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)]"
      >
        <ArrowLeft size={16} />
        Back to My Orders
      </button>

      <section className="card overflow-hidden">
        {/* HEADER */}

        <div className="flex items-center justify-between border-b border-[var(--border)] p-4">
          <div>
            <h2 className="font-bold">Upcoming Deliveries</h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Active orders with scheduled delivery dates.
            </p>
          </div>

          <span className="rounded-lg bg-[var(--background)] px-3 py-1.5 text-xs">
            {orders.length} Orders
          </span>
        </div>

        {/* ORDERS */}

        {groupedOrders.length > 0 ? (
          <div className="divide-y divide-[var(--border)]">
            {groupedOrders.map(([deliveryDate, dayOrders]) => (
              <div key={deliveryDate}>
                {/* DATE HEADER */}

                <div className="flex flex-wrap items-center gap-2 bg-[var(--background)] px-4 py-3">
                  <CalendarDays size={16} className="text-[var(--primary)]" />

                  <h3 className="text-sm font-bold">
                    {formatDeliveryDate(deliveryDate)}
                  </h3>

                  <span className="text-xs text-[var(--text-secondary)]">
                    ({dayOrders.length} orders)
                  </span>
                </div>

                {/* ORDERS FOR THIS DATE */}

                {dayOrders.map((order) => (
                  <div
                    key={order.id || order.orderNumber}
                    className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] p-4"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold">
                        {order.orderNumber || order.id} ·{" "}
                        {order.customerName ||
                          order.customer?.name ||
                          "Customer"}
                      </p>

                      <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">
                        {(order.items || [])
                          .map((item) => item.dressName || item.name)
                          .filter(Boolean)
                          .join(", ") ||
                          order.dressName ||
                          "Order items"}
                      </p>

                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        Delivery: {deliveryDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <OrderStatusBadge status={order.orderStatus} />
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          /* EMPTY STATE */

          <div className="p-12 text-center">
            <AlertCircle
              size={35}
              className="mx-auto mb-3 text-[var(--text-secondary)]"
            />

            <p className="font-semibold">No upcoming deliveries</p>

            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              Active assigned orders with today's or future delivery dates will
              appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
