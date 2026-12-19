import { useState } from "react";
import {
  Download,
  Crown,
  UserRoundSearch,
  Mail,
  ArrowUpRight,
  X,
  Users,
  CheckCircle2,
  Send,
  FileSpreadsheet,
} from "lucide-react";
import { getCustomers } from "../../data/customerStore";

const actions = [
  {
    id: "export",
    title: "Export Customers",
    description: "Download customer information as a CSV file.",
    icon: Download,
    label: "Export Data",
  },
  {
    id: "vip",
    title: "View VIP Customers",
    description: "Explore your most valuable customers.",
    icon: Crown,
    label: "View VIPs",
  },
  {
    id: "inactive",
    title: "Find Inactive Customers",
    description: "Find customers whose status is Inactive.",
    icon: UserRoundSearch,
    label: "Find Customers",
  },
  {
    id: "newsletter",
    title: "Send Newsletter",
    description: "Prepare an update for your customer community.",
    icon: Mail,
    label: "Create Newsletter",
  },
];

function QuickActions({ onQuickFilter, quickFilter }) {
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [newsletterReady, setNewsletterReady] = useState(false);

  // Export customer information as a CSV file
  const exportCustomers = () => {
    const headers = [
      "Customer ID",
      "Name",
      "Email",
      "Phone",
      "Status",
      "Segment",
      "Total Orders",
      "Total Spent",
      "Join Date",
    ];

    const liveCustomers = getCustomers().filter((customer) => customer.status !== "Archived");
    const rows = liveCustomers.map((customer) => [
      customer.id,
      customer.name,
      customer.email,
      customer.phone,
      customer.status,
      customer.segment,
      customer.totalOrders,
      customer.totalSpent,
      customer.joinDate,
    ]);

    const escapeCSV = (value) =>
      '"' + String(value ?? "").replace(/"/g, '""') + '"';

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\r\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "SmartStock-Customers.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  };

  // Handle each quick action
  const handleAction = (actionId) => {
    if (actionId === "export") {
      exportCustomers();
      return;
    }

    if (actionId === "vip") {
      onQuickFilter(quickFilter === "VIP" ? "" : "VIP");
      return;
    }

    if (actionId === "inactive") {
      onQuickFilter(quickFilter === "Inactive" ? "" : "Inactive");
      return;
    }

    if (actionId === "newsletter") {
      setNewsletterReady(false);
      setNewsletterOpen(true);
    }
  };

  // Newsletter is a UI-only draft. No email is sent.
  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    setNewsletterReady(true);
  };

  return (
    <section className="mt-6">
      {/* Section Heading */}
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-[var(--heading)]">
              Quick Actions
            </h2>
            <span className="rounded-full bg-[var(--light-beige)] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[var(--primary)]">
              CUSTOMER TOOLS
            </span>
          </div>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Manage customer activities with quick access to essential tools.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Users size={15} />
          <span>{getCustomers().filter((customer) => customer.status !== "Archived").length} customers</span>
        </div>
      </div>

      {/* Quick Action Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action, index) => {
          const Icon = action.icon;

          return (
            <button
              key={action.id}
              type="button"
              onClick={() => handleAction(action.id)}
              style={{ animationDelay: `${index * 100}ms` }}
              className="group relative min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--primary)] hover:shadow-[0_14px_30px_rgba(63,83,69,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {/* Decorative corner accent */}
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[var(--light-beige)] opacity-50 transition-transform duration-500 group-hover:scale-150" />

              <div className="relative flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-5deg]">
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-[var(--text-secondary)] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--primary)]"
                />
              </div>

              <div className="relative mt-5">
                <h3 className="text-sm font-bold text-[var(--heading)] transition-colors group-hover:text-[var(--primary)]">
                  {action.title}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-[var(--text-secondary)]">
                  {action.description}
                </p>
              </div>

              <div className="relative mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                <span className="text-xs font-semibold text-[var(--primary)]">
                  {action.label}
                </span>

                <span className="h-7 w-7 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--primary)] transition-all duration-300 group-hover:bg-[var(--primary)] group-hover:text-white">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Newsletter Modal */}
      {newsletterOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setNewsletterOpen(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="newsletter-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl"
          >
            <div className="flex items-start justify-between border-b border-[var(--border)] p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
                  <Mail size={21} />
                </div>
                <div>
                  <h3
                    id="newsletter-title"
                    className="font-bold text-[var(--heading)]"
                  >
                    Create Newsletter
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Prepare a message for your customers.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setNewsletterOpen(false)}
                className="rounded-lg p-2 text-[var(--text-secondary)] transition-colors hover:bg-[var(--light-beige)]"
                aria-label="Close newsletter"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="space-y-4 p-5 sm:p-6">
              {newsletterReady ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-5 text-center">
                  <CheckCircle2
                    size={35}
                    className="mx-auto text-[var(--primary)]"
                  />
                  <h4 className="mt-3 font-semibold text-[var(--heading)]">
                    Newsletter draft prepared
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                    Your draft is ready in this preview. No email has been sent.
                  </p>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="newsletter-audience"
                      className="mb-2 block text-sm font-medium text-[var(--heading)]"
                    >
                      Select Audience
                    </label>
                    <select
                      id="newsletter-audience"
                      name="audience"
                      required
                      defaultValue="all"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15"
                    >
                      <option value="all">All Customers</option>
                      <option value="vip">VIP Customers</option>
                      <option value="active">Active Customers</option>
                      <option value="inactive">Inactive Customers</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="newsletter-subject"
                      className="mb-2 block text-sm font-medium text-[var(--heading)]"
                    >
                      Email Subject
                    </label>
                    <input
                      id="newsletter-subject"
                      name="subject"
                      required
                      placeholder="Enter newsletter subject"
                      className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="newsletter-message"
                      className="mb-2 block text-sm font-medium text-[var(--heading)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="newsletter-message"
                      name="message"
                      required
                      rows={5}
                      placeholder="Write your newsletter message..."
                      className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/15"
                    />
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-[var(--light-beige)] p-3 text-xs leading-5 text-[var(--primary)]">
                    <FileSpreadsheet size={16} className="mt-0.5 shrink-0" />
                    This is a frontend preview only. Email delivery is not connected.
                  </div>
                </>
              )}

              <div className="flex flex-wrap justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setNewsletterOpen(false)}
                  className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
                >
                  {newsletterReady ? "Close" : "Cancel"}
                </button>

                {!newsletterReady && (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--primary-hover)]"
                  >
                    <Send size={15} />
                    Send Newsletter
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}

export default QuickActions;









