import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addCustomer, getCustomers } from "../../data/customerStore";
import useNotifications from "../../hooks/useNotifications";

import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  Save,
  X,
  FileText,
  Users,
} from "lucide-react";

function AddCustomerPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    status: "Active",
    segment: "Regular",
    notes: "",
  });

  const [profileImage, setProfileImage] = useState("");
  const [message, setMessage] = useState("");

  // Update form fields
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  // Select profile image
  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  // Save new customer
  const handleSubmit = (event) => {
    event.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim().toLowerCase();
    const phone = formData.phone.trim();

    if (!name || !email || !phone) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const existingCustomers = getCustomers();

    const emailExists = existingCustomers.some(
      (customer) => customer.email?.trim().toLowerCase() === email,
    );

    if (emailExists) {
      setMessage("A customer with this email already exists.");
      return;
    }

    const now = new Date().toISOString();

    const newCustomer = {
      ...formData,
      id: `CUS-${Date.now()}`,
      name,
      email,
      phone,
      address: formData.address.trim(),
      city: formData.city.trim(),
      notes: formData.notes.trim(),
      joinDate: now.slice(0, 10),
      totalOrders: 0,
      totalSpent: 0,
      avatar: profileImage,
      purchases: [],
      activities: [
        {
          title: "Customer Added",
          description: "New customer profile created.",
          date: now,
        },
      ],
    };

    addCustomer(newCustomer);

    // Create notification after successful customer creation
    addNotification({
      sourceId: `customer-added-${newCustomer.id}`,
      type: "customer",
      priority: "info",
      title: "New Customer Added",
      description: `${newCustomer.name} has been added to your customer list.`,
      createdAt: now,
      target: "/admin/customers",
      icon: "user-round",
    });

    navigate("/admin/customers");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--heading)] outline-none transition placeholder:text-[var(--text-secondary)] focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/10";

  const labelClass = "text-sm font-medium text-[var(--heading)]";

  return (
    <div className="min-h-screen space-y-6 bg-[var(--background)] p-4 text-[var(--heading)] sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <button
            type="button"
            onClick={() => navigate("/admin/customers")}
            className="mt-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
            aria-label="Back to customers"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Add New Customer
            </h1>

            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Create a new customer profile for your boutique.
            </p>
          </div>
        </div>
      </div>

      {/* Customer Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Profile Image */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Profile</h2>
          </div>

          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--light-beige)]">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Customer profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <UserRound size={38} className="text-[var(--primary)]" />
              )}
            </div>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--light-beige)]">
                <Camera size={17} />
                Upload Profile Image
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Select an image from your device.
              </p>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <UserRound size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Personal Information</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>
                Full Name <span className="text-red-500">*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter customer full name"
                className={inputClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>
                Email Address <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="customer@example.com"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Phone Number <span className="text-red-500">*</span>
              </label>

              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+93 70 123 4567"
                  className={`${inputClass} pl-11`}
                  required
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>City</label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
                className={inputClass}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClass}>Address</label>

              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-4 top-[22px] text-[var(--text-secondary)]"
                />

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter complete address"
                  className={`${inputClass} pl-11`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Customer Classification */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center gap-2">
            <Users size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Classification</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Customer Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Blocked">Blocked</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Customer Segment</label>

              <select
                name="segment"
                value={formData.segment}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Regular">Regular</option>
                <option value="VIP">VIP</option>
                <option value="New">New</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </section>

        {/* Customer Notes */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <FileText size={19} className="text-[var(--primary)]" />
            <h2 className="font-semibold">Customer Notes</h2>
          </div>

          <label className={labelClass}>Additional Notes</label>

          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            placeholder="Add customer preferences, interests, or other important information..."
            className={`${inputClass} resize-y`}
          />
        </section>

        {/* Error Message */}
        {message && (
          <div
            role="alert"
            className="rounded-xl border border-[var(--border)] bg-[var(--light-beige)] p-4 text-sm text-[var(--heading)]"
          >
            {message}
          </div>
        )}

        {/* Form Actions */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/admin/customers")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--light-beige)]"
          >
            <X size={17} />
            Cancel
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-hover)]"
          >
            <Save size={17} />
            Save Customer
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddCustomerPage;
