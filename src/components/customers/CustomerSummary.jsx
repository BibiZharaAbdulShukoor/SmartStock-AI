import { useEffect, useState } from "react";
import { Users, UserCheck, Crown, ShoppingBag } from "lucide-react";

import { getCustomers, subscribeCustomers } from "../../data/customerStore";

// Calculate customer statistics from the shared customer data
const calculateSummary = (customers) => {
  const visibleCustomers = customers.filter(
    (customer) => customer.status !== "Archived",
  );

  const totalCustomers = visibleCustomers.length;

  const activeCustomers = visibleCustomers.filter(
    (customer) => customer.status === "Active",
  ).length;

  const vipCustomers = visibleCustomers.filter(
    (customer) => customer.segment === "VIP",
  ).length;

  const totalPurchases = visibleCustomers.reduce(
    (total, customer) => total + (Number(customer.totalSpent) || 0),
    0,
  );

  return [
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString(),
      description: "Current registered customers",
      icon: Users,
    },
    {
      title: "Active Customers",
      value: activeCustomers.toLocaleString(),
      description: "Customers with active accounts",
      icon: UserCheck,
    },
    {
      title: "VIP Customers",
      value: vipCustomers.toLocaleString(),
      description: "Customers in the VIP segment",
      icon: Crown,
    },
    {
      title: "Total Purchases",
      value: `$${totalPurchases.toLocaleString("en-US", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
      })}`,
      description: "Total recorded customer spending",
      icon: ShoppingBag,
    },
  ];
};

function CustomerSummary() {
  const [summaryCards, setSummaryCards] = useState(() =>
    calculateSummary(getCustomers()),
  );

  // Listen for customer data changes
  useEffect(() => {
    const updateSummary = () => {
      setSummaryCards(calculateSummary(getCustomers()));
    };

    return subscribeCustomers(updateSummary);
  }, []);

  return (
    <>
      <style>
        {`
          @keyframes customerCardEnter {
            from {
              opacity: 0;
              transform: translateY(16px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes customerWaveMove {
            0%, 100% {
              transform: translateX(0);
            }
            50% {
              transform: translateX(-12px);
            }
          }

          @keyframes customerIconFloat {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-3px);
            }
          }

          .customer-summary-card {
            position: relative;
            isolation: isolate;
            overflow: hidden;
            animation: customerCardEnter 0.65s ease-out both;
            transition:
              transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
          }

          .customer-summary-card:hover {
            transform: translateY(-5px);
            border-color: var(--primary);
            box-shadow: 0 12px 28px color-mix(
              in srgb,
              var(--primary) 13%,
              transparent
            );
          }

          .customer-summary-icon {
            transition: transform 0.35s ease;
          }

          .customer-summary-card:hover .customer-summary-icon {
            animation: customerIconFloat 1.2s ease-in-out infinite;
          }

          .customer-summary-wave {
            animation: customerWaveMove 5s ease-in-out infinite;
          }

          .customer-summary-card:hover .customer-summary-wave {
            animation-duration: 2.5s;
          }

          @media (prefers-reduced-motion: reduce) {
            .customer-summary-card,
            .customer-summary-icon,
            .customer-summary-wave {
              animation: none;
              transition: none;
            }

            .customer-summary-card:hover {
              transform: none;
            }
          }
        `}
      </style>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              style={{ animationDelay: `${index * 100}ms` }}
              className="customer-summary-card group min-w-0 h-[155px] rounded-2xl border p-4 shadow-sm"
              style={{
                animationDelay: `${index * 100}ms`,
                backgroundColor: "var(--surface)",
                borderColor: "var(--border)",
                boxShadow: "var(--shadow)",
              }}
            >
              <div className="relative z-10 flex items-center justify-between gap-3">
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {card.title}
                </p>

                <div
                  className="customer-summary-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--light-beige)",
                    color: "var(--primary)",
                  }}
                >
                  <Icon size={20} strokeWidth={1.8} />
                </div>
              </div>

              <h3
                className="relative z-10 mt-3 text-2xl font-bold"
                style={{ color: "var(--heading)" }}
              >
                {card.value}
              </h3>

              <p
                className="relative z-10 mt-2 text-xs"
                style={{ color: "var(--text-secondary)" }}
              >
                {card.description}
              </p>

              {/* Decorative bottom waves */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[42px] overflow-hidden"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 400 70"
                  preserveAspectRatio="none"
                  className="h-full w-full"
                >
                  <path
                    className="customer-summary-wave"
                    d="M0 35 C70 5 120 65 200 35 S330 5 400 35 V70 H0 Z"
                    fill="var(--primary)"
                    opacity="0.08"
                  />

                  <path
                    className="customer-summary-wave"
                    d="M0 45 C80 15 130 70 210 42 S330 15 400 42 V70 H0 Z"
                    fill="var(--primary)"
                    opacity="0.12"
                  />

                  <path
                    d="M0 55 C80 35 140 70 220 52 S330 30 400 50 V70 H0 Z"
                    fill="var(--primary)"
                    opacity="0.16"
                  />
                </svg>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default CustomerSummary;
