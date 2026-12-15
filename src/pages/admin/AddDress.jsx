import DressForm from "../../components/dresses/DressForm";
import useDresses from "../../hooks/useDresses";
import useNotifications from "../../hooks/useNotifications";

export default function AddDress() {
  const { addDress } = useDresses();
  const { addNotification } = useNotifications();

  const handleSave = (values) => {
    addDress(values);

    addNotification({
      sourceId: `dress-added-${values.sku}`,
      type: "inventory",
      priority: "info",
      title: "New Dress Added",
      description: `${values.name} has been added to your dress inventory.`,
      createdAt: new Date().toISOString(),
      target: "/admin/dresses",
      icon: "shirt",
    });
  };

  return (
    <main className="min-h-screen  p-4 transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <DressForm onSave={handleSave} submitLabel="Save Dress" />
      </div>
    </main>
  );
}
