import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock3 } from "lucide-react";

import ActivityLogs from "../../components/staff/ActivityLogs";

export default function StaffActivityPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-full p-3 sm:p-5 lg:p-6">
      <button
        onClick={() => navigate("/admin/staff")}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      >
        <ArrowLeft size={17} />
        Back to Staff Management
      </button>

      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
          <Clock3 size={27} />
        </div>

        <div>
          <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
            Staff Activity Logs
          </h1>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Review recent actions performed by your team.
          </p>
        </div>
      </div>

      <ActivityLogs />
    </main>
  );
}
