import { useLocation, useNavigate, useParams } from "react-router-dom";
import DressForm from "../../components/dresses/DressForm";
import useDresses from "../../hooks/useDresses";
import useNotifications from "../../hooks/useNotifications";

export default function EditDress() {
  const { id } = useParams();
  const { dresses, updateDress } = useDresses();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const backPath = location.state?.from === "catalog" ? "/admin/dresses-catalog" : "/admin/dresses";

  const dress = dresses.find((item) => String(item.id) === String(id));

  if (!dress) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-8 text-[var(--heading)]">
        Dress not found.
        <button
          onClick={() => navigate("/admin/dresses")}
          className="ml-2 text-[var(--primary)] underline"
        >
          Back to dresses
        </button>
      </main>
    );
  }

  const handleUpdate = (values) => {
    updateDress(id, values);

    addNotification({
      sourceId: `dress-updated-${id}-${Date.now()}`,
      type: "inventory",
      priority: "info",
      title: "Dress Updated",
      description: `${values.name} information has been updated successfully.`,
      createdAt: new Date().toISOString(),
      target: "/admin/dresses",
      icon: "shirt",
    });

    navigate(backPath, { replace: true });
  };

  return (
    <main className="min-h-screen p-4 transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            SmartStock AI / Dresses
          </p>

          <h1 className="mt-1 font-serif text-3xl font-semibold text-[var(--heading)]">
            Edit Dress
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Update the information for {dress.name}.
          </p>
        </div>

        <DressForm
          key={dress.id}
          initialValues={dress}
          onSave={handleUpdate}
          submitLabel="Update Dress"
          backPath={backPath}
        />
      </div>
    </main>
  );
}

