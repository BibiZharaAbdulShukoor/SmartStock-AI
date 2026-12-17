import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import ManagePermissions from "../../components/staff/ManagePermissions";

export default function PermissionsPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-full bg-[var(--background)] p-3 sm:p-5 lg:p-6">
      <button
        onClick={() => navigate("/admin/staff")}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      >
        <ArrowLeft size={17} />
        Back to Staff Management
      </button>

      <div className="mb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <ShieldCheck size={27} />
          </div>

          <div>
            <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
              Manage Permissions
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Control system access for Admin, Manager and Staff roles.
            </p>
          </div>
        </div>
      </div>

      <ManagePermissions />
    </main>
  );
}
