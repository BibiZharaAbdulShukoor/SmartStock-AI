import { useEffect, useState } from "react";
import { X, Pencil, Camera, Trash2 } from "lucide-react";

const field =
  "w-full rounded-xl border border-[#d9ded5] bg-white px-3 py-2.5 text-sm text-[#252d27] outline-none transition focus:border-[#71856b] focus:ring-2 focus:ring-[#71856b]/10";

const label = "block space-y-1.5 text-xs font-semibold text-[#252d27]";

export default function EditCustomerModal({
  customer,
  open = true,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(customer || {});
  const [photoError, setPhotoError] = useState("");

  useEffect(() => {
    setForm({
      ...(customer || {}),
      city: customer?.city || "",
      address: customer?.address || "",
      status: customer?.status || "Active",
      segment:
        customer?.segment ||
        (customer?.type === "VIP"
          ? "VIP"
          : customer?.type === "Premium" || customer?.type === "New"
            ? "New"
            : "Regular"),
      notes: customer?.notes || "",
    });

    setPhotoError("");
  }, [customer]);

  if (!open || !customer) return null;

  const change = (event) => {
    const { name, value } = event.target;

    setForm((old) => ({
      ...old,
      [name]: value,
      ...(name === "segment"
        ? {
            type:
              value === "VIP" ? "VIP" : value === "New" ? "Premium" : "Regular",
          }
        : {}),
    }));
  };

  const handlePhotoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setPhotoError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 1024 * 1024) {
      setPhotoError("Image size must not exceed 1 MB.");
      event.target.value = "";
      return;
    }

    setPhotoError("");

    const reader = new FileReader();

    reader.onload = () => {
      setForm((old) => ({
        ...old,
        avatar: String(reader.result || ""),
      }));
    };

    reader.onerror = () => {
      setPhotoError("Unable to read this image. Please try again.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const updatedForm = {
      ...form,
      type:
        form.segment === "VIP"
          ? "VIP"
          : form.segment === "New"
            ? "Premium"
            : "Regular",
    };

    onSave?.(updatedForm);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="my-6 max-h-[90vh] w-full max-w-2xl space-y-5 overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#252d27]">
              <Pencil size={19} />
              Edit Customer
            </h2>

            <p className="mt-1 text-xs text-stone-500">
              Update customer information and details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-100 hover:text-stone-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Profile Image */}
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-[#d9ded5] bg-[#fbfaf7] p-5 sm:flex-row">
          <div className="grid size-24 shrink-0 place-items-center overflow-hidden rounded-full border-4 border-[#e9ede5] bg-[#e9ede5] text-[#5f6f5c]">
            {form.avatar ? (
              <img
                src={form.avatar}
                alt="Customer profile preview"
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold">
                {(form.name || "C")
                  .split(" ")
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <h3 className="text-sm font-bold text-[#252d27]">
              Customer Profile Photo
            </h3>

            <p className="mt-1 text-xs text-stone-500">
              Choose a profile picture. Maximum file size: 1 MB.
            </p>

            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#5f6f5c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#3f5345]">
                <Camera size={15} />
                Change Photo
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handlePhotoChange}
                />
              </label>

              {form.avatar && (
                <button
                  type="button"
                  onClick={() => {
                    setForm((old) => ({ ...old, avatar: "" }));
                    setPhotoError("");
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d9ded5] bg-white px-3 py-2 text-xs font-semibold text-stone-600 transition hover:bg-stone-50"
                >
                  <Trash2 size={14} />
                  Remove Photo
                </button>
              )}
            </div>

            {photoError && (
              <p className="mt-2 text-xs text-red-600">{photoError}</p>
            )}
          </div>
        </section>

        {/* Personal Information */}
        <section className="space-y-4">
          <h3 className="border-b border-[#e9ede5] pb-2 text-sm font-bold text-[#252d27]">
            Personal Information
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Full Name
              <input
                className={field}
                name="name"
                value={form.name || ""}
                onChange={change}
                placeholder="Enter full name"
                required
              />
            </label>

            <label className={label}>
              Email
              <input
                className={field}
                name="email"
                type="email"
                value={form.email || ""}
                onChange={change}
                placeholder="Enter email address"
              />
            </label>

            <label className={label}>
              Phone
              <input
                className={field}
                name="phone"
                value={form.phone || ""}
                onChange={change}
                placeholder="Enter phone number"
                required
              />
            </label>

            <label className={label}>
              City
              <input
                className={field}
                name="city"
                value={form.city || ""}
                onChange={change}
                placeholder="Enter city"
              />
            </label>

            <label className={`${label} sm:col-span-2`}>
              Address
              <input
                className={field}
                name="address"
                value={form.address || ""}
                onChange={change}
                placeholder="Enter complete address"
              />
            </label>
          </div>
        </section>

        {/* Customer Status & Segment */}
        <section className="space-y-4">
          <h3 className="border-b border-[#e9ede5] pb-2 text-sm font-bold text-[#252d27]">
            Customer Status & Segment
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={label}>
              Customer Status
              <select
                className={field}
                name="status"
                value={form.status || "Active"}
                onChange={change}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
            </label>

            <label className={label}>
              Customer Segment
              <select
                className={field}
                name="segment"
                value={form.segment || "Regular"}
                onChange={change}
              >
                <option value="Regular">Regular</option>
                <option value="VIP">VIP</option>
                <option value="New">New</option>
              </select>
            </label>
          </div>
        </section>

        {/* Customer Notes */}
        <section className="space-y-3">
          <h3 className="border-b border-[#e9ede5] pb-2 text-sm font-bold text-[#252d27]">
            Customer Notes
          </h3>

          <label className={label}>
            Notes
            <textarea
              className={field}
              name="notes"
              value={form.notes || ""}
              onChange={change}
              rows={4}
              placeholder="Add any additional information about this customer..."
            />
          </label>
        </section>

        {/* Footer */}
        <div className="flex justify-end gap-2 border-t border-[#e9ede5] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#d9ded5] bg-white px-4 py-2.5 text-sm font-semibold text-stone-600 transition hover:bg-stone-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="rounded-xl bg-[#5f6f5c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3f5345]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
