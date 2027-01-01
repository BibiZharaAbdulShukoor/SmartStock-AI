import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Plus,
  Search,
  Trash2,
  ClipboardCheck,
  ClipboardList,
  ShoppingBag,
  CalendarDays,
  UserRound,
  X,
  AlertTriangle,
} from "lucide-react";

import {
  addTask,
  deleteTask,
  getTasks,
  getAssignedTasks,
  updateTask,
} from "../../services/staffService";

import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";

export default function MyTasksPage() {
  const [rows, setRows] = useState(getTasks());
  const [assignedTasks, setAssignedTasks] = useState(getAssignedTasks());

  const [q, setQ] = useState("");
  const [show, setShow] = useState(false);

  // Delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
  });

  const refresh = () => {
    setRows(getTasks());
    setAssignedTasks(getAssignedTasks());
  };

  useEffect(() => {
    const handleUpdate = () => refresh();

    window.addEventListener("smartstock-staff-updated", handleUpdate);
    window.addEventListener("smartstock-orders-updated", handleUpdate);
    window.addEventListener("smartstock:data-updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);

    return () => {
      window.removeEventListener("smartstock-staff-updated", handleUpdate);
      window.removeEventListener("smartstock-orders-updated", handleUpdate);
      window.removeEventListener("smartstock:data-updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  // Add personal task
  const submit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return;

    addTask({
      ...form,
      title: form.title.trim(),
      source: "personal",
    });

    setForm({
      title: "",
      description: "",
      dueDate: "",
      priority: "Medium",
    });

    setShow(false);
    refresh();
  };

  // Search assigned tasks
  const filteredAssignedTasks = useMemo(() => {
    const search = q.toLowerCase();

    return assignedTasks.filter(
      (task) =>
        String(task.title || "")
          .toLowerCase()
          .includes(search) ||
        String(task.description || "")
          .toLowerCase()
          .includes(search),
    );
  }, [assignedTasks, q]);

  // Search personal tasks
  const filteredPersonalTasks = useMemo(() => {
    const search = q.toLowerCase();

    return rows.filter(
      (task) =>
        String(task.title || "")
          .toLowerCase()
          .includes(search) ||
        String(task.description || "")
          .toLowerCase()
          .includes(search),
    );
  }, [rows, q]);

  // Update personal task status
  const updatePersonalStatus = (id, status) => {
    updateTask(id, { status });
    refresh();
  };

  // Open delete confirmation modal
  const removePersonalTask = (id) => {
    setSelectedTaskId(id);
    setShowDeleteModal(true);
  };

  // Confirm delete personal task
  const confirmDeleteTask = () => {
    if (selectedTaskId === null) return;

    deleteTask(selectedTaskId);

    setShowDeleteModal(false);
    setSelectedTaskId(null);

    refresh();
  };

  // Assigned tasks section
  const renderAssignedTasks = () => (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
            <ClipboardList size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[var(--heading)]">Assigned Tasks</h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Orders and rentals assigned by admin
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#e9ede5] px-3 py-1.5 text-xs font-bold text-[#5f6f5c]">
          {filteredAssignedTasks.length} Tasks
        </span>
      </div>

      {filteredAssignedTasks.length === 0 ? (
        <div className="p-10 text-center">
          <ClipboardList
            size={35}
            className="mx-auto mb-3 text-[var(--text-secondary)]"
          />

          <p className="font-semibold text-[var(--heading)]">
            No assigned tasks
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Orders and rentals assigned to you will appear here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
              <tr>
                {[
                  "Task",
                  "Type",
                  "Due Date",
                  "Priority",
                  "Status",
                  "Details",
                ].map((heading) => (
                  <th key={heading} className="px-5 py-3">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredAssignedTasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-t border-[var(--border)] transition hover:bg-[var(--background)]"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[var(--heading)]">
                      {task.title}
                    </p>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {task.description}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                        task.type === "Order"
                          ? "bg-blue-50 text-blue-600"
                          : "bg-purple-50 text-purple-600"
                      }`}
                    >
                      {task.type === "Order" ? (
                        <ShoppingBag size={13} />
                      ) : (
                        <CalendarDays size={13} />
                      )}

                      {task.type}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-xs text-[var(--text-secondary)]">
                    {task.date ? String(task.date).slice(0, 10) : "—"}
                  </td>

                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {task.priority || "Medium"}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={task.status || "Pending"} />
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      to={task.target}
                      className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
                    >
                      View Details
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  // Personal tasks section
  const renderPersonalTasks = () => (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5efe5] text-[#a17b43]">
            <UserRound size={21} />
          </div>

          <div>
            <h2 className="font-bold text-[var(--heading)]">
              My Personal Tasks
            </h2>

            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Tasks created and managed by you
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[#f5efe5] px-3 py-1.5 text-xs font-bold text-[#a17b43]">
          {filteredPersonalTasks.length} Tasks
        </span>
      </div>

      {filteredPersonalTasks.length === 0 ? (
        <div className="p-10 text-center">
          <ClipboardCheck
            size={35}
            className="mx-auto mb-3 text-[var(--text-secondary)]"
          />

          <p className="font-semibold text-[var(--heading)]">
            No personal tasks yet
          </p>

          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Create your own task using the Add Personal Task button.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-[var(--background)] text-xs text-[var(--text-secondary)]">
              <tr>
                {["Task", "Due Date", "Priority", "Status", "Actions"].map(
                  (heading) => (
                    <th key={heading} className="px-5 py-3">
                      {heading}
                    </th>
                  ),
                )}
              </tr>
            </thead>

            <tbody>
              {filteredPersonalTasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-t border-[var(--border)] transition hover:bg-[var(--background)]"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[var(--heading)]">
                      {task.title}
                    </p>

                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {task.description || "No description"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {task.dueDate || "—"}
                  </td>

                  <td className="px-5 py-4 text-[var(--text-secondary)]">
                    {task.priority || "Medium"}
                  </td>

                  <td className="px-5 py-4">
                    <select
                      value={task.status || "Pending"}
                      onChange={(e) =>
                        updatePersonalStatus(task.id, e.target.value)
                      }
                      className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 text-xs"
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                  </td>

                  <td className="px-5 py-4">
                    <button
                      type="button"
                      onClick={() => removePersonalTask(task.id)}
                      className="rounded-lg p-2 text-rose-500 transition hover:bg-rose-50"
                      title="Delete personal task"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );

  return (
    <>
      <StaffPageHeader
        title={
          <span className="inline-flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
              <ClipboardCheck size={22} />
            </span>

            <span>My Tasks</span>
          </span>
        }
        subtitle="Manage your assigned work and personal tasks in one place."
        action={
          <button
            onClick={() => setShow(true)}
            className="primary-button flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            <Plus size={17} />
            Add Personal Task
          </button>
        }
      />

      {/* Search */}
      <div className="card mb-5 p-4">
        <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2.5">
          <Search size={17} className="text-[var(--text-secondary)]" />

          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search assigned and personal tasks..."
            className="w-full bg-transparent text-sm outline-none"
          />
        </div>
      </div>

      {/* Assigned Tasks */}
      <div className="mb-6">{renderAssignedTasks()}</div>

      {/* Personal Tasks */}
      <div>{renderPersonalTasks()}</div>

      {/* Add Personal Task Modal */}
      {show && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
          onClick={() => setShow(false)}
        >
          <form
            onSubmit={submit}
            onClick={(e) => e.stopPropagation()}
            className="card w-full max-w-lg space-y-4 p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]">
                  <ClipboardCheck size={21} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-[var(--heading)]">
                    Add Personal Task
                  </h2>

                  <p className="text-xs text-[var(--text-secondary)]">
                    Create a task for yourself.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShow(false)}
                className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--background)]"
              >
                <X size={19} />
              </button>
            </div>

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
              rows={3}
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs text-[var(--text-secondary)]">
                  Due Date
                </label>

                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({ ...form, dueDate: e.target.value })
                  }
                  className="w-full min-w-0 rounded-xl border border-[var(--border)] bg-transparent p-3 text-sm"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs text-[var(--text-secondary)]">
                  Priority
                </label>

                <select
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value })
                  }
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 text-sm"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShow(false)}
                className="rounded-xl border border-[var(--border)] px-4 py-2 text-sm"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="primary-button rounded-xl px-4 py-2 text-sm"
              >
                Save Task
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onClick={() => {
            setShowDeleteModal(false);
            setSelectedTaskId(null);
          }}
        >
          <div
            className="card w-full max-w-md rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedTaskId(null);
                }}
                className="rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--background)]"
              >
                <X size={19} />
              </button>
            </div>

            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-rose-100 text-rose-600">
              <AlertTriangle size={27} />
            </div>

            <h2 className="text-center text-lg font-bold text-[var(--heading)]">
              Delete Personal Task?
            </h2>

            <p className="mt-2 text-center text-sm leading-6 text-[var(--text-secondary)]">
              Are you sure you want to delete this task? This action cannot be
              undone.
            </p>

            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedTaskId(null);
                }}
                className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDeleteTask}
                className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
              >
                <span className="flex items-center gap-2">
                  <Trash2 size={16} />
                  Delete Task
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
