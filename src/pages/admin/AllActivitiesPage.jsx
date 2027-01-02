import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, Activity } from "lucide-react";

import ActivityTimeline from "../../components/reports/ActivityTimeline";

import { getActivity } from "../../services/staffService";

export default function AllActivitiesPage() {
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activities, setActivities] = useState([]);

  // =====================================
  // LOAD ACTIVITIES
  // =====================================

  const loadActivities = useCallback(() => {
    const data = getActivity();

    const formattedActivities = (Array.isArray(data) ? data : [])
      .filter((item) => item.timestamp || item.createdAt)
      .map((item) => ({
        ...item,

        title: item.title || item.text || "Activity",

        description: item.description || "",

        actor: item.actor || item.actorName || "Unknown User",

        timestamp: item.timestamp || item.createdAt,
      }))
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      );

    setActivities(formattedActivities);
  }, []);

  // =====================================
  // LISTEN FOR ACTIVITY UPDATES
  // =====================================

  useEffect(() => {
    loadActivities();

    window.addEventListener("smartstock-staff-updated", loadActivities);

    window.addEventListener("storage", loadActivities);

    return () => {
      window.removeEventListener("smartstock-staff-updated", loadActivities);

      window.removeEventListener("storage", loadActivities);
    };
  }, [loadActivities]);

  // =====================================
  // SEARCH ACTIVITIES
  // =====================================

  const filteredActivities = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();

    if (!searchTerm) {
      return activities;
    }

    return activities.filter((item) => {
      const searchableText = [
        item.title,
        item.description,
        item.actor,
        item.actorEmail,
        item.actorRole,
        item.type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(searchTerm);
    });
  }, [activities, query]);

  // =====================================
  // PAGE
  // =====================================

  return (
    <main className="min-h-screen space-y-5 p-4 text-[var(--heading)] sm:p-6 lg:p-7">
      {/* Back Button */}

      <button
        type="button"
        onClick={() => navigate("/admin/reports")}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-opacity hover:opacity-70"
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
          A complete timeline of staff activities and boutique operations.
        </p>
      </div>

      {/* Search */}

      <div
        className="flex items-center gap-2 rounded-xl border px-3"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <Search size={17} className="shrink-0 text-[var(--text-secondary)]" />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search activities..."
          className="w-full bg-transparent py-3 text-sm text-[var(--heading)] outline-none placeholder:text-[var(--text-secondary)]"
        />

        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="shrink-0 text-xs font-medium text-[var(--primary)] hover:opacity-70"
          >
            Clear
          </button>
        )}
      </div>

      {/* Activity Count */}

      <div className="flex items-center justify-between">
        <p className="text-xs text-[var(--text-secondary)]">
          Showing {filteredActivities.length} of {activities.length} activities
        </p>
      </div>

      {/* Activity Timeline */}

      {filteredActivities.length > 0 ? (
        <ActivityTimeline activities={filteredActivities} />
      ) : (
        <div
          className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border p-6 text-center"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <div
            className="rounded-full p-4"
            style={{
              backgroundColor: "var(--light-beige)",
              color: "var(--primary)",
            }}
          >
            <Activity size={25} />
          </div>

          <h3
            className="mt-4 text-sm font-bold"
            style={{ color: "var(--heading)" }}
          >
            {query ? "No matching activities" : "No activities yet"}
          </h3>

          <p
            className="mt-2 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {query
              ? "Try searching with another keyword."
              : "Staff activities will appear here when operations are performed."}
          </p>
        </div>
      )}
    </main>
  );
}
