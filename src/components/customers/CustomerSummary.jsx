import { useEffect, useState } from "react";
import {
  Users,
  UserCheck,
  Crown,
  ShoppingBag,
} from "lucide-react";

import {
  getCustomers,
  subscribeCustomers,
} from "../../data/customerStore";

// Calculate customer statistics from the shared customer data
const calculateSummary = (customers) => {
  const visibleCustomers = customers.filter(
    (customer) => customer.status !== "Archived"
  );

  const totalCustomers = visibleCustomers.length;

  const activeCustomers = visibleCustomers.filter(
    (customer) => customer.status === "Active"
  ).length;

  const vipCustomers = visibleCustomers.filter(
    (customer) => customer.segment === "VIP"
  ).length;

  const totalPurchases = visibleCustomers.reduce(
    (total, customer) => total + (Number(customer.totalSpent) || 0),
    0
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
    calculateSummary(getCustomers())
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
              transform: translateY(22px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .customer-summary-card {
            animation: customerCardEnter 0.65s ease-out both;
            transition:
              transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
          }

          .customer-summary-card:hover {
            transform: translateY(-7px);
            border-color: var(--primary);
            box-shadow: 0 12px 28px rgba(63, 83, 69, 0.13);
          }

          .customer-summary-icon {
            transition: transform 0.35s ease;
          }

          .customer-summary-card:hover .customer-summary-icon {
            transform: scale(1.12) rotate(-5deg);
          }

          @media (prefers-reduced-motion: reduce) {
            .customer-summary-card {
              animation: none;
              transition: none;
            }

            .customer-summary-card:hover {
              transform: none;
            }

            .customer-summary-icon {
              transition: none;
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
              style={{ animationDelay: `${index * 120}ms` }}
              className="customer-summary-card min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {card.title}
                </p>

                <div className="customer-summary-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                  <Icon size={21} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-bold text-[var(--heading)]">
                {card.value}
              </h3>

              <p className="mt-3 text-xs text-[var(--text-secondary)]">
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default CustomerSummary;

