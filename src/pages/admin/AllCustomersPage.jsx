import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  UserPlus,
  Archive,
  LayoutDashboard,
} from "lucide-react";

import QuickActions from "../../components/customers/QuickActions";
import CustomerTable from "../../components/customers/CustomerTable";

function AllCustomersPage() {
  const [quickFilter, setQuickFilter] = useState("");

  return (
    <div className="w-full min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <Users size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              All Customers
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Search, filter, and manage all customer records.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/customers"
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <Users size={18} />
            Customers
          </Link>

          <Link
            to="/admin/customers/archived"
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <Archive size={18} />
            Archived Customers
          </Link>

          <Link
            to="/admin/customers/add"
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <UserPlus size={18} />
            Add New Customer
          </Link>
        </div>
      </div>

      <QuickActions
        onQuickFilter={setQuickFilter}
        quickFilter={quickFilter}
      />

      <div className="mt-6">
        <CustomerTable
          quickFilter={quickFilter}
          onClearQuickFilter={() => setQuickFilter("")}
        />
      </div>
    </div>
  );
}

export default AllCustomersPage;


