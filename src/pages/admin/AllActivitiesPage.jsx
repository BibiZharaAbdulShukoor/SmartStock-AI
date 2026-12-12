import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";

import ActivityTimeline from "../../components/reports/ActivityTimeline";
import { activities } from "../../data/reportData";

export default function AllActivitiesPage() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return activities.filter((item) =>
      `${item.title} ${item.description} ${item.actor}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
  }, [query]);

  return (
    <main className="min-h-screen space-y-5 bg-[var(--background)] p-4 text-[var(--heading)] sm:p-6 lg:p-7">
      {/* Back Button */}
      <button
        onClick={() => navigate("/admin/reports")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      >
        <ArrowLeft size={17} />
        Back to Reports
      </button>

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--heading)]">
          All Activities
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          A complete timeline of recent boutique activity.
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3">
        <Search size={17} className="shrink-0 text-[var(--text-secondary)]" />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search activities..."
          className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)]"
        />
      </div>

      {/* Activity Timeline */}
      <ActivityTimeline activities={filtered} />
    </main>
  );
}
