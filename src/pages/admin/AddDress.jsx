import { useNavigate } from "react-router-dom";
import DressForm from "../../components/dresses/DressForm";
import useDresses from "../../hooks/useDresses";

export default function AddDress() {
  const { addDress } = useDresses();
  const navigate = useNavigate();

  const handleSave = (values) => {
    addDress(values);
    navigate("/admin/dresses", { replace: true });
  };

  return (
    <main className="min-h-screen duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Page Header */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            SmartStock AI / Dresses
          </p>

          <h1 className="mt-1 font-serif text-3xl font-semibold text-[var(--heading)]">
            Add New Dress
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Add a new design to your boutique collection.
          </p>
        </div>

        {/* Dress Form */}
        <DressForm onSave={handleSave} submitLabel="Save Dress" />
      </div>
    </main>
  );
}
