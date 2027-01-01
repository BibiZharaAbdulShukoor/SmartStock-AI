import { useEffect, useState } from "react";
import { Plus, Search, Trash2, ClipboardCheck } from "lucide-react";
import {
  addTask,
  deleteTask,
  getTasks,
  getStaffProfile,
  updateTask,
} from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";
export default function MyTasksPage() {
  const [rows, setRows] = useState(getTasks());
  const [q, setQ] = useState("");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });
  const refresh = () => setRows(getTasks());
  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    return () =>
      window.removeEventListener("smartstock-staff-updated", refresh);
  }, []);
  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const staff = getStaffProfile();
    const now = new Date().toISOString();

    addTask({
      ...form,
      staffId: staff.id || "",
      staffName: staff.name || "",
      staffEmail: staff.email || "",
      createdByStaffId: staff.id || "",
      createdByStaffName: staff.name || "",
      createdByStaffEmail: staff.email || "",
      createdAt: now,
      updatedAt: now,
    });
    setForm({ title: "", description: "", dueDate: "", priority: "Medium" });
    setShow(false);
    refresh();
  };
  return (
    <>
      <StaffPageHeader
        title={<span className="inline-flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]"><ClipboardCheck size={22} /></span><span>My Tasks</span></span>}
        subtitle="View and manage the tasks assigned to you."
        action={
          <button
            onClick={() => setShow(true)}
            className="primary-button flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            <Plus size={17} /> Add personal task
          </button>
        }
      />
      <div className="card overflow-hidden">
        <div className="border-b border-[var(--border)] p-4">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2">
            <Search size={17} className="text-[var(--text-secondary)]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tasks..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
              <tr>
                {["Task", "Due date", "Priority", "Status", "Actions"].map(
                  (x) => (
                    <th key={x} className="px-5 py-3">
                      {x}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((t) => t.title.toLowerCase().includes(q.toLowerCase()))
                .map((t) => (
                  <tr key={t.id} className="border-t border-[var(--border)]">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-[var(--heading)]">
                        {t.title}
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {t.description}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {t.dueDate || "—"}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {t.priority}
                    </td>
                    <td className="px-5 py-4">
                      <select
                        value={t.status}
                        onChange={(e) => {
                          const staff = getStaffProfile();
                          const nextStatus = e.target.value;
                          const now = new Date().toISOString();

                          updateTask(t.id, {
                            status: nextStatus,
                            updatedAt: now,
                            updatedByStaffId: staff.id || "",
                            updatedByStaffName: staff.name || "",
                            ...(nextStatus === "Completed"
                              ? {
                                  completedAt: now,
                                  completedByStaffId: staff.id || "",
                                  completedByStaffName: staff.name || "",
                                  completedByStaffEmail: staff.email || "",
                                }
                              : {
                                  completedAt: "",
                                  completedByStaffId: "",
                                  completedByStaffName: "",
                                  completedByStaffEmail: "",
                                }),
                          });
                          refresh();
                        }}
                        className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-xs"
                      >
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => {
                          if (confirm("Delete this personal task?")) {
                            deleteTask(t.id);
                            refresh();
                          }
                        }}
                        className="rounded-lg p-2 text-rose-500 hover:bg-rose-50"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="p-8 text-center text-sm text-[var(--text-secondary)]">
              No tasks yet.
            </p>
          )}
        </div>
      </div>
      {show && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
          <form
            onSubmit={submit}
            className="card w-full max-w-lg space-y-4 p-6"
          >
            <h2 className="text-lg font-bold">Add personal task</h2>
            <input
              required
              placeholder="Task title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
            />
            <textarea
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="min-w-0 rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
              />
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShow(false)}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button className="primary-button rounded-xl px-4 py-2 text-sm">
                Save task
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

