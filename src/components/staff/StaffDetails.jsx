import {
  Mail,
  Phone,
  CalendarDays,
  Building2,
  ShieldCheck,
  BriefcaseBusiness,
  Pencil,
} from "lucide-react";

export default function StaffDetails({ staff, onEdit }) {
  if (!staff) return null;

  const details = [
    {
      icon: Mail,
      label: "Email Address",
      value: staff.email,
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: staff.phone,
    },
    {
      icon: BriefcaseBusiness,
      label: "Role",
      value: staff.role,
    },
    {
      icon: Building2,
      label: "Department",
      value: staff.department,
    },
    {
      icon: CalendarDays,
      label: "Join Date",
      value: staff.joinDate,
    },
    {
      icon: ShieldCheck,
      label: "Account Status",
      value: staff.status,
    },
  ];

  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <img
            src={staff.image}
            alt={staff.name}
            className="h-20 w-20 rounded-2xl border-2 border-[var(--border)] object-cover"
          />

          <div>
            <h2 className="font-serif text-2xl font-bold text-[var(--heading)]">
              {staff.name}
            </h2>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {staff.role} · {staff.department}
            </p>

            <span className="mt-2 inline-flex rounded-full bg-[var(--light-beige)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
              {staff.status}
            </span>
          </div>
        </div>

        <button
          onClick={onEdit}
          className="flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary-hover)]"
        >
          <Pencil size={16} />
          Edit Staff
        </button>
      </div>

      <h3 className="mb-4 mt-5 font-serif text-lg font-bold text-[var(--heading)]">
        Personal Information
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {details.map(({ icon: Icon, label, value }) => (
          <div
            key={label}
            className="rounded-xl border border-[var(--border)] bg-[var(--background)] p-4"
          >
            <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
              <Icon size={16} className="text-[var(--primary)]" />
              {label}
            </div>

            <p className="mt-2 break-words text-sm font-semibold text-[var(--heading)]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4">
        <h3 className="font-serif font-bold text-[var(--heading)]">
          Performance Overview
        </h3>

        <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
          Performance information will be calculated from verified completed
          orders, inventory activities and manager evaluations after the
          activity and reporting modules are connected.
        </p>
      </div>
    </section>
  );
}
