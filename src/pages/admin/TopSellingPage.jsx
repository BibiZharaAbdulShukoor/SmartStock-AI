import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, SlidersHorizontal } from "lucide-react";
import { topDresses } from "../../data/reportData";
import ReportTable from "../../components/reports/ReportTable";

export default function TopSellingPage() {
  const navigate = useNavigate();
  const [range, setRange] = useState("This Month");
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () =>
      topDresses.filter((d) =>
        d.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );
  return (
    <main className="min-h-screen space-y-5 bg-[var(--background)] p-4 text-[var(--heading)] sm:p-6 lg:p-7">
      <button
        onClick={() => navigate("/admin/reports")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      >
        <ArrowLeft size={17} /> Back to Reports
      </button>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold">Top Selling Dresses</h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Explore the best-performing dresses in your boutique.
          </p>
        </div>
        <select
          value={range}
          onChange={(e) => setRange(e.target.value)}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none"
        >
          <option>This Week</option>
          <option>This Month</option>
          <option>This Year</option>
          <option>All Time</option>
        </select>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3">
        <Search size={17} className="text-[var(--text-secondary)]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search dresses..."
          className="w-full bg-transparent py-3 text-sm outline-none"
        />
        <SlidersHorizontal size={17} className="text-[var(--text-secondary)]" />
      </div>
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((dress, i) => (
          <article
            key={dress.id}
            className="flex items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[var(--shadow)]"
          >
            <div
              className={`flex h-20 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${dress.color} font-bold text-white`}
            >
              {dress.initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-[var(--primary)]">
                RANK #{i + 1}
              </p>
              <h3 className="mt-1 truncate font-bold">{dress.name}</h3>
              <p className="text-xs text-[var(--text-secondary)]">
                {dress.category} · {dress.price}
              </p>
              <p className="mt-2 text-sm font-semibold">{dress.sales} sold</p>
            </div>
          </article>
        ))}
      </section>
      <ReportTable />
      <p className="text-xs text-[var(--text-secondary)]">
        Selected range: {range}. Values shown are sample UI data.
      </p>
    </main>
  );
}
