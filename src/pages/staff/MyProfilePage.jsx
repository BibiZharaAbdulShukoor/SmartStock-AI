import { useState } from "react";
import {
  getStaffProfile,
  updateStaffProfile,
} from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
export default function MyProfilePage() {
  const [p, setP] = useState(getStaffProfile());
  const [saved, setSaved] = useState(false);
  const change = (k, v) => {
    setP({ ...p, [k]: v });
    setSaved(false);
  };
  return (
    <>
      <StaffPageHeader
        title="My Profile"
        subtitle="Manage your personal staff information."
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateStaffProfile(p);
          setSaved(true);
        }}
        className="card max-w-2xl space-y-5 p-6"
      >
        <div className="flex items-center gap-4">
          <div className="grid size-16 place-items-center rounded-full bg-[var(--light-beige)] text-xl font-bold text-[var(--primary)]">
            {p.name
              .split(" ")
              .map((x) => x[0])
              .slice(0, 2)
              .join("")}
          </div>
          <div>
            <p className="font-bold">{p.name}</p>
            <p className="text-sm text-[var(--text-secondary)]">{p.role}</p>
          </div>
        </div>
        {[
          ["name", "Full name"],
          ["email", "Email address"],
          ["role", "Job title"],
          ["department", "Department"],
        ].map(([key, label]) => (
          <label key={key} className="block">
            <span className="mb-1.5 block text-sm font-medium">{label}</span>
            <input
              value={p[key] || ""}
              onChange={(e) => change(key, e.target.value)}
              className="w-full rounded-xl border border-[var(--border)] bg-transparent px-3 py-3 text-sm"
            />
          </label>
        ))}
        <div className="flex items-center gap-3">
          <button className="primary-button rounded-xl px-5 py-2.5 text-sm font-semibold">
            Save changes
          </button>
          {saved && (
            <span className="text-sm text-emerald-600">Profile saved.</span>
          )}
        </div>
      </form>
    </>
  );
}
