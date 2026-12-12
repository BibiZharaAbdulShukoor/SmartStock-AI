
import { useState } from "react";
import { Link } from "react-router-dom";
import { Users, Download, UserPlus, BarChart3 } from "lucide-react";
import { customers } from "../../data/customers";
import { exportCustomersToCSV } from "../../utils/customerExport";

import CustomerSummary from "../../components/customers/CustomerSummary";
import CustomerOverview from "../../components/customers/CustomerOverview";
import CustomerSegments from "../../components/customers/CustomerSegments";
import QuickActions from "../../components/customers/QuickActions";
import CustomerTable from "../../components/customers/CustomerTable";

function CustomersPage() {
  // Shared filter between Quick Actions and Customer Table
  const [quickFilter, setQuickFilter] = useState("");

  return (
    <div className="w-full min-w-0">
      {/* Page Header */}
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

        {/* Header Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/admin/customers/analytics"
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <BarChart3 size={18} />
            Customer Analytics
          </Link>

          <button
            type="button"
            onClick={() => exportCustomersToCSV(customers)}
            className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <Download size={18} />
            Export Customers
          </button>

          <button
            type="button"
            onClick={() => (window.location.href = "/admin/customers/add")}
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <UserPlus size={18} />
            Add New Customer
          </button>
        </div>
      </div>

      {/* Customer Summary Cards */}
      <CustomerSummary />

      {/* Customer Charts */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
        <CustomerOverview />
        <CustomerSegments />
      </div>

      {/* Customer Quick Actions */}
      <div className="mt-6">
        <QuickActions
          onQuickFilter={setQuickFilter}
          quickFilter={quickFilter}
        />
      </div>

      {/* Customer Table */}
      <div className="mt-6">
        <CustomerTable
          quickFilter={quickFilter}
          onClearQuickFilter={() => setQuickFilter("")}
        />
      </div>
    </div>
  );
}

export default CustomersPage;




