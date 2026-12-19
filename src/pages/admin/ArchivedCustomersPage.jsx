import { Link } from "react-router-dom";
import { Archive, Users, LayoutDashboard } from "lucide-react";

import CustomerTable from "../../components/customers/CustomerTable";

function ArchivedCustomersPage() {
  return (
    <div className="w-full min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <Archive size={25} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-[var(--heading)]">
              Archived Customers
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              View, restore, or permanently delete archived customer profiles.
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
            to="/admin/customers/list"
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Users size={18} />
            All Customers
          </Link>
        </div>
      </div>

      <CustomerTable showArchived />
    </div>
  );
}

export default ArchivedCustomersPage;


