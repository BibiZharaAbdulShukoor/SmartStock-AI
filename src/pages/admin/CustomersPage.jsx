import { Link } from "react-router-dom";
import { Users, UserPlus, BarChart3, List } from "lucide-react";

import CustomerSummary from "../../components/customers/CustomerSummary";
import CustomerOverview from "../../components/customers/CustomerOverview";
import CustomerSegments from "../../components/customers/CustomerSegments";

function CustomersPage() {
  return (
    <div className="w-full min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <Users size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Customer Management
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Manage your customers and track their activity.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/customers/analytics"
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <BarChart3 size={18} />
            Customer Analytics
          </Link>
        </div>
      </div>

      <CustomerSummary />

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <CustomerOverview />
        <CustomerSegments />
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <div>
          <h2 className="text-lg font-semibold text-[var(--heading)]">
            Customer Directory
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            View, search, edit, and manage all customer records.
          </p>
        </div>

        <Link
          to="/admin/customers/list"
          className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <List size={18} />
          View All Customers
        </Link>
      </div>
    </div>
  );
}

export default CustomersPage;

