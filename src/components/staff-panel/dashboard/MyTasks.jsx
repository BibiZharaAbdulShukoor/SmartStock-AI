import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowRight, Clock3 } from "lucide-react";
import { getTasks } from "../../../services/staffService";
import StatusBadge from "../common/StatusBadge";
export default function MyTasks() {
  const [tasks, setTasks] = useState(getTasks().slice(0, 4));
  useEffect(() => {
    const f = () => setTasks(getTasks().slice(0, 4));
    window.addEventListener("smartstock-staff-updated", f);
    return () => window.removeEventListener("smartstock-staff-updated", f);
  }, []);
  return (
    <section className="card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[var(--heading)]">My Tasks</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Your latest assigned tasks
          </p>
        </div>
        <Link
          to="/staff/tasks"
          className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)]"
        >
          View all <ArrowRight size={14} />
        </Link>
      </div>
      <div className="space-y-3">
        {tasks.map((t) => (
          <div
            key={t.id}
            className="flex flex-col gap-2 rounded-xl border border-[var(--border)] p-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--heading)]">
                {t.title}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                <Clock3 size={12} />
                {t.dueDate} · {t.priority} priority
              </p>
            </div>
            <StatusBadge status={t.status} />
          </div>
        ))}
      </div>
    </section>
  );
}
