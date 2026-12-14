import { Download, Plus, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrderHeader = ({ onExport }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--light-beige)] text-[var(--primary)]">
          <ShoppingBag size={27} strokeWidth={1.8} />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-[var(--heading)] sm:text-3xl">
            Orders Management
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Track and manage all customer orders.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onExport}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:border-[var(--primary)] hover:bg-[var(--background)]"
        >
          <Download size={17} />
          Export Orders
        </button>

        <button
          type="button"
          onClick={() => navigate("/admin/orders/new")}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
        >
          <Plus size={18} />
          New Order
        </button>
      </div>
    </div>
  );
};

export default OrderHeader;
