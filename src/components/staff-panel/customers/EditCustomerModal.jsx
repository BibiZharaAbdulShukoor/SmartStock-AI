import { useEffect, useState } from "react";
import { X, Pencil, UserRound, Camera, Trash2 } from "lucide-react";

const field =
  "w-full rounded-xl border border-[#d9ded5] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#71856b]";

const toList = (value) =>
  Array.isArray(value)
    ? value
    : typeof value === "string" && value.trim()
      ? value.split(",").map((item) => item.trim()).filter(Boolean)
      : [];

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
      colors: toList(customer?.colors),
      sizes: toList(customer?.sizes),
      categories: toList(customer?.categories),
      style: Array.isArray(customer?.styles)
        ? customer.styles.join(", ")
        : customer?.style || "",
      specialRequirements: customer?.specialRequirements || "",
    });
    setPhotoError("");
  }, [customer]);

  if (!open || !customer) return null;

  const change = (event) =>
    setForm((old) => ({
      ...old,
      [event.target.name]: event.target.value,
    }));

  const changeList = (name, value) =>
    setForm((old) => ({
      ...old,
      [name]: value.split(",").map((item) => item.trim()).filter(Boolean),
    }));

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

  const type =
    form.type ||
    (form.segment === "VIP"
      ? "VIP"
      : form.segment === "New"
        ? "Premium"
        : "Regular");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave?.(form);
        }}
        className="my-6 max-h-[90vh] w-full max-w-2xl space-y-5 overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#252d27]">
              <Pencil size={19} /> Edit Customer
            </h2>
            <p className="mt-1 text-xs text-stone-500">
              Update customer information and preferences.
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close">
            <X />
          </button>
        </div>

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
            <h3 className="text-sm font-bold text-[#252d27]">Customer Profile Photo</h3>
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
                  className="inline-flex items-center gap-2 rounded-lg border border-[#d9ded5] bg-white px-3 py-2 text-xs font-semibold text-stone-600 hover:bg-stone-50"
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

        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-semibold">
            Full Name
            <input className={field} name="name" value={form.name || ""} onChange={change} required />
          </label>

          <label className="space-y-1 text-xs font-semibold">
            Email
            <input className={field} name="email" type="email" value={form.email || ""} onChange={change} />
          </label>

          <label className="space-y-1 text-xs font-semibold">
            Phone
            <input className={field} name="phone" value={form.phone || ""} onChange={change} required />
          </label>

          <label className="space-y-1 text-xs font-semibold">
            Customer Type
            <select className={field} name="type" value={type} onChange={change}>
              <option>Regular</option>
              <option>Premium</option>
              <option>VIP</option>
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold sm:col-span-2">
            Address
            <input className={field} name="address" value={form.address || ""} onChange={change} />
          </label>

          <label className="space-y-1 text-xs font-semibold sm:col-span-2">
            Notes
            <textarea className={field} name="notes" value={form.notes || ""} onChange={change} rows={3} />
          </label>
        </div>

        <section className="space-y-3 rounded-xl border border-[#d9ded5] p-4">
          <h3 className="text-sm font-bold text-[#252d27]">Customer Preferences</h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-xs font-semibold">
              Favorite Colors
              <input className={field} value={toList(form.colors).join(", ")} onChange={(event) => changeList("colors", event.target.value)} placeholder="Ivory, Champagne, Black" />
            </label>

            <label className="space-y-1 text-xs font-semibold">
              Preferred Sizes
              <input className={field} value={toList(form.sizes).join(", ")} onChange={(event) => changeList("sizes", event.target.value)} placeholder="S, M, L" />
            </label>

            <label className="space-y-1 text-xs font-semibold">
              Preferred Categories
              <input className={field} value={toList(form.categories).join(", ")} onChange={(event) => changeList("categories", event.target.value)} placeholder="Bridal, Evening Wear" />
            </label>

            <label className="space-y-1 text-xs font-semibold">
              Preferred Styles
              <input className={field} name="style" value={form.style || ""} onChange={change} placeholder="Classic, Modern, Minimal" />
            </label>

            <label className="space-y-1 text-xs font-semibold sm:col-span-2">
              Special Requirements
              <textarea className={field} name="specialRequirements" value={form.specialRequirements || ""} onChange={change} rows={3} placeholder="Alterations, fitting needs, or other requirements..." />
            </label>
          </div>
        </section>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-xl border border-[#d9ded5] px-4 py-2 text-sm">
            Cancel
          </button>
          <button type="submit" className="rounded-xl bg-[#5f6f5c] px-5 py-2 text-sm font-semibold text-white">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
