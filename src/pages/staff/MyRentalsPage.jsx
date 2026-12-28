import { useEffect, useMemo, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { getRentals, updateRental, getStaffProfile } from "../../services/staffService";
import StaffPageHeader from "../../components/staff-panel/common/StaffPageHeader";
import StatusBadge from "../../components/staff-panel/common/StatusBadge";
import RentalSummary from "../../components/staff-panel/rentals/RentalSummary";
import UpcomingReturns from "../../components/staff-panel/rentals/UpcomingReturns";
import PickupSchedule from "../../components/staff-panel/rentals/PickupSchedule";
import RentalSearch from "../../components/staff-panel/rentals/RentalSearch";
import RentalFilters from "../../components/staff-panel/rentals/RentalFilters";
import RentalSort from "../../components/staff-panel/rentals/RentalSort";
import StaffRentalsTable from "../../components/staff-panel/rentals/StaffRentalsTable";
import RentalPagination from "../../components/staff-panel/rentals/RentalPagination";
import RentalStatistics from "../../components/staff-panel/rentals/RentalStatistics";
import TopRentalDresses from "../../components/staff-panel/rentals/TopRentalDresses";
import RentalQuickActions from "../../components/staff-panel/rentals/RentalQuickActions";
import EditRentalModal from "../../components/staff-panel/rentals/EditRentalModal";
import RentalReceipt from "../../components/staff-panel/rentals/RentalReceipt";

const conditions = ["Excellent", "Good", "Minor Damage", "Damaged"];
const prepStatuses = ["Pending", "Confirmed", "Preparing", "Ready for Pickup"];
const MAX_PHOTOS = 3;
const MAX_FILE_SIZE = 1024 * 1024;

function rentalId(r) {
  return r.id || r.rentalId || "â€”";
}

function customerName(r) {
  return r.customer || r.customerName || "Unknown customer";
}

function dressName(r) {
  return r.dress || r.dressName || "Dress";
}

function canPickup(r) {
  return ["Ready for Pickup", "Ready"].includes(r.status);
}

function canReturn(r) {
  return ["Active", "Rented", "Overdue"].includes(r.status);
}

function readPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please select an image file."));
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      reject(new Error("Each photo must be 1 MB or smaller."));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve({
      name: file.name,
      type: file.type,
      data: reader.result,
    });
    reader.onerror = () => reject(new Error("Could not read this image."));
    reader.readAsDataURL(file);
  });
}

function ConditionModal({ rental, mode, onClose, onSave }) {
  const [condition, setCondition] = useState(mode === "reinspection" ? "" : "Excellent");
  const [hasDamage, setHasDamage] = useState(false);
  const [description, setDescription] = useState("");
  const [notes, setNotes] = useState("");
  const [cleaningRequired, setCleaningRequired] = useState(false);
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [staffConfirmed, setStaffConfirmed] = useState(false);

  const isPickup = mode === "pickup";
  const isReinspection = mode === "reinspection";

  async function addPhotos(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    setError("");

    if (photos.length + files.length > MAX_PHOTOS) {
      setError(`You can upload up to ${MAX_PHOTOS} photos.`);
      return;
    }

    try {
      const loaded = await Promise.all(files.map(readPhoto));
      setPhotos((current) => [...current, ...loaded]);
    } catch (err) {
      setError(err.message);
    }
  }

  function save() {
    if (!staffConfirmed) {
      setError("Please confirm that you inspected this dress.");
      return;
    }
    if (!condition) {
      setError("Please select the garment condition.");
      return;
    }
    if ((hasDamage || ["Minor Damage", "Damaged"].includes(condition)) && !description.trim()) {
      setError("Please describe the existing damage.");
      return;
    }

    setSaving(true);
    const recordedAt = new Date().toISOString();
    const record = {
      condition,
      hasDamage,
      damageDescription: hasDamage ? description.trim() : "",
      description: description.trim(),
      notes: notes.trim(),
      photos,
      staffId: "",
      staffName: "",
      recordedAt,
    };

    if (!isPickup) {
      record.cleaningRequired = cleaningRequired;
    }

    onSave(record, isPickup ? "Active" : "Returned");
  }

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center overflow-y-auto bg-black/50 p-3 sm:p-5">
      <div className="my-auto w-full max-w-xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl sm:p-6">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              {isReinspection ? "Re-inspection" : isPickup ? "Pickup inspection" : "Return inspection"}
            </p>
            <h2 className="mt-1 text-xl font-bold text-[var(--heading)]">
              {isReinspection ? "Verify garment condition before release" : isPickup ? "Record handover condition" : "Record return condition"}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Rental #{rentalId(rental)} Â· {dressName(rental)}
            </p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg px-3 py-1 text-xl text-[var(--text-secondary)]" aria-label="Close">
            Ã—
          </button>
        </div>

        <div className="space-y-4">
          <label className="block text-sm font-semibold text-[var(--heading)]">
            Dress condition
            <select value={condition} onChange={(e) => { setCondition(e.target.value); if (["Minor Damage", "Damaged"].includes(e.target.value)) setHasDamage(true); }} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-normal">
              <option value="">Select condition</option>
              {conditions.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>

          <label className="flex items-center gap-3 rounded-xl bg-[var(--background)] p-3 text-sm text-[var(--heading)]">
            <input type="checkbox" checked={hasDamage} onChange={(e) => setHasDamage(e.target.checked)} />
            Existing damage or visible issue
          </label>

          {hasDamage && (
            <label className="block text-sm font-semibold text-[var(--heading)]">
              Damage description *
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-normal" placeholder="Describe the damage or issue..." />
            </label>
          )}

          {!hasDamage && (
            <label className="block text-sm font-semibold text-[var(--heading)]">
              Description (optional)
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-normal" placeholder="Additional condition details..." />
            </label>
          )}

          {!isPickup && (
            <label className="flex items-center gap-3 rounded-xl bg-[var(--background)] p-3 text-sm text-[var(--heading)]">
              <input type="checkbox" checked={cleaningRequired} onChange={(e) => setCleaningRequired(e.target.checked)} />
              Cleaning required before next rental
            </label>
          )}

          <label className="block text-sm font-semibold text-[var(--heading)]">
            Staff notes
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-normal" placeholder="Add internal notes..." />
          </label>

          <div>
            <p className="mb-2 text-sm font-semibold text-[var(--heading)]">Condition photos (maximum 3, 1 MB each)</p>
            <label className="inline-flex cursor-pointer items-center rounded-xl border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
              Add photos
              <input type="file" accept="image/*" multiple onChange={addPhotos} className="hidden" disabled={photos.length >= MAX_PHOTOS} />
            </label>
            {photos.length > 0 && (
              <div className="mt-3 grid grid-cols-3 gap-2">
                {photos.map((photo, index) => (
                  <div key={`${photo.name}-${index}`} className="relative">
                    <img src={photo.data} alt={photo.name} className="h-24 w-full rounded-lg object-cover" />
                    <button type="button" onClick={() => setPhotos((current) => current.filter((_, i) => i !== index))} className="absolute right-1 top-1 rounded-full bg-black/70 px-2 text-white" aria-label="Remove photo">Ã—</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-[var(--border)] p-3 text-sm text-[var(--heading)]">
            <input type="checkbox" checked={staffConfirmed} onChange={(e) => setStaffConfirmed(e.target.checked)} className="mt-1" />
            <span>I confirm that I personally inspected the dress and that the condition and photos above are accurate.</span>
          </label>

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

          <div className="flex flex-col-reverse gap-2 border-t border-[var(--border)] pt-4 sm:flex-row sm:justify-end">
            <button type="button" onClick={onClose} className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-semibold">Cancel</button>
            <button type="button" disabled={saving} onClick={save} className="primary-button rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-50">
              {saving ? "Saving..." : isReinspection ? "Confirm inspection" : isPickup ? "Confirm handover" : "Confirm return"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function RentalDetails({ rental, onClose, onInspect, onReinspect }) {
  const pickup = rental.pickupCondition;
  const returned = rental.returnCondition;
  const history = Array.isArray(rental.activityHistory) ? rental.activityHistory : [];
  const reinspectionHistory = Array.isArray(rental.reinspectionHistory) ? rental.reinspectionHistory : [];
  const latestReinspection = reinspectionHistory.length
    ? reinspectionHistory[reinspectionHistory.length - 1]
    : null;
  const returnedNeedsPreparation =
    Boolean(returned?.hasDamage) ||
    ["Minor Damage", "Damaged"].includes(returned?.condition) ||
    Boolean(returned?.cleaningRequired);
  const latestNeedsPreparation = latestReinspection
    ? Boolean(latestReinspection.hasDamage) ||
      ["Minor Damage", "Damaged"].includes(latestReinspection.condition) ||
      Boolean(latestReinspection.cleaningRequired)
    : false;
  const verifiedClearance =
    Boolean(latestReinspection) &&
    latestReinspection.staffConfirmed === true &&
    !latestNeedsPreparation;
  const prepStatus = String(rental.garmentPrepStatus || "").toLowerCase();
  const needsReinspection =
    (Boolean(rental.garmentPrepStatus) && prepStatus !== "ready") ||
    (returnedNeedsPreparation && !verifiedClearance) ||
    latestNeedsPreparation;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[var(--surface)] p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[var(--primary)]">RENTAL DETAILS</p>
            <h2 className="mt-1 text-xl font-bold text-[var(--heading)]">Rental #{rentalId(rental)}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--heading)] transition hover:bg-[var(--background)]"
          >
            Back
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-[var(--background)] p-4">
          <h3 className="font-bold text-[var(--heading)]">{dressName(rental)}</h3>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">{customerName(rental)}</p>
          <div className="mt-3"><StatusBadge status={rental.status} /></div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div><p className="text-[var(--text-secondary)]">Pickup date</p><p className="font-semibold">{rental.pickupDate || "â€”"}</p></div>
            <div><p className="text-[var(--text-secondary)]">Return date</p><p className="font-semibold">{rental.returnDate || "â€”"}</p></div>
            <div><p className="text-[var(--text-secondary)]">Rental amount</p><p className="font-semibold">{rental.fee ?? rental.amount ?? "â€”"}</p></div>
            <div><p className="text-[var(--text-secondary)]">Payment status</p><p className="font-semibold">{rental.paymentStatus || rental.payment || "â€”"}</p></div>
          </div>
        </div>

        <section className="mt-6">
          <section className="mt-6 rounded-xl border border-[var(--border)] p-4">
  <h3 className="font-bold text-[var(--heading)]">Garment preparation</h3>
  <p className="mt-2 text-sm text-[var(--text-secondary)]">
    Status: <strong className={rental.garmentPrepStatus === "Ready" ? "text-green-700" : "text-amber-700"}>
      {rental.garmentPrepStatus || (
        !returned
          ? "Not inspected"
          : returned.hasDamage ||
            ["Minor Damage", "Damaged"].includes(returned.condition) ||
            returned.cleaningRequired
            ? "Pending"
            : "Ready"
      )}
    </strong>
  </p>
  {String(rental.status || "").toLowerCase() === "returned" && needsReinspection && (
      <button
        type="button"
        onClick={() => onReinspect(rental)}
        className="primary-button mt-3 rounded-xl px-4 py-2 text-sm font-semibold"
      >
        Re-inspect Garment
      </button>
    )}
</section>
<h3 className="font-bold text-[var(--heading)]">Condition history</h3>
          <div className="mt-3 space-y-3">
            {[
              ["Pickup condition", pickup],
              ["Return condition", returned],
            ].map(([title, record]) => (
              <div key={title} className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-semibold text-[var(--heading)]">{title}</p>
                {record ? (
                  <>
                    <p className="mt-2 text-sm">Condition: <strong>{record.condition}</strong></p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">{record.damageDescription || record.description || record.notes || "No additional notes."}</p>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{record.recordedAt ? new Date(record.recordedAt).toLocaleString() : "Date not recorded"}</p>
                    {record.cleaningRequired && <p className="mt-2 text-sm font-semibold text-amber-700">Cleaning required</p>}
                    {record.photos?.length > 0 && <div className="mt-3 grid grid-cols-3 gap-2">{record.photos.map((photo, i) => <img key={i} src={photo.data || photo} alt={`${title} ${i + 1}`} className="h-20 w-full rounded-lg object-cover" />)}</div>}
                  </>
                ) : <p className="mt-2 text-sm text-[var(--text-secondary)]">Not recorded yet.</p>}
              </div>
            ))}
            {reinspectionHistory.map((record, index) => (
              <div key={record.recordedAt || index} className="rounded-xl border border-[var(--border)] p-4">
                <p className="font-semibold text-[var(--heading)]">Re-inspection #{index + 1}</p>
                <p className="mt-2 text-sm">Condition: <strong>{record.condition || "Not recorded"}</strong></p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {record.damageDescription || record.description || record.notes || "No additional notes."}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {record.recordedAt ? new Date(record.recordedAt).toLocaleString() : "Date not recorded"}
                </p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Inspected by: {record.staffName || "Staff not recorded"}
                </p>
                {record.staffConfirmed && (
                  <p className="mt-2 text-sm font-semibold text-green-700">Staff confirmation recorded</p>
                )}
                {record.cleaningRequired && (
                  <p className="mt-2 text-sm font-semibold text-amber-700">Cleaning required</p>
                )}
                {record.photos?.length > 0 && (
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    {record.photos.map((photo, i) => (
                      <img key={i} src={photo.data || photo} alt={`Re-inspection ${index + 1}, photo ${i + 1}`} className="h-20 w-full rounded-lg object-cover" />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h3 className="font-bold text-[var(--heading)]">Activity history</h3>
          <div className="mt-3 space-y-3">
            {history.length ? history.slice().reverse().map((item, i) => (
              <div key={item.id || i} className="border-l-2 border-[var(--primary)] pl-3">
                <p className="text-sm text-[var(--heading)]">{item.text || item.action || "Rental updated"}</p>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{item.timestamp ? new Date(item.timestamp).toLocaleString() : ""} {item.staffName ? `Â· ${item.staffName}` : ""}</p>
              </div>
            )) : <p className="text-sm text-[var(--text-secondary)]">No activity recorded.</p>}
          </div>
        </section>

        <div className="mt-6 flex flex-wrap gap-2">
          <RentalReceipt rental={rental} />
          {canPickup(rental) && <button onClick={() => onInspect("pickup")} className="primary-button rounded-xl px-4 py-2 text-sm font-semibold">Record pickup</button>}
          {canReturn(rental) && <button onClick={() => onInspect("return")} className="primary-button rounded-xl px-4 py-2 text-sm font-semibold">Record return</button>}
        </div>
      </div>
    </div>
  );
}

export default function MyRentalsPage() {
  const [searchParams] = useSearchParams();
  const requestedStatus = searchParams.get("status");
  const [rows, setRows] = useState(() => getRentals());
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Statuses");
  const [dateFilter, setDateFilter] = useState("All Dates");
  const [sortBy, setSortBy] = useState("newest");
  const [customStart, setCustomStart] = useState("");
  const [customEnd, setCustomEnd] = useState("");
  const [selected, setSelected] = useState(null);
  const [inspection, setInspection] = useState(null);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const refresh = () => {
    const updated = getRentals();
    setRows(updated);
    setSelected((current) =>
      current
        ? updated.find((r) => String(r.id) === String(current.id)) || null
        : null
    );
  };

  const saveRentalEdits = (patch) => {
    if (!editing?.id) return;

    updateRental(editing.id, null, patch);
    setEditing(null);
    refresh();
  };

  useEffect(() => {
    window.addEventListener("smartstock-staff-updated", refresh);
    window.addEventListener("smartstock:data-updated", refresh);
    window.addEventListener("storage", refresh);

    return () => {
      window.removeEventListener("smartstock-staff-updated", refresh);
      window.removeEventListener("smartstock:data-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    setStatusFilter(requestedStatus === "Overdue" ? "Overdue" : "All Statuses");
    setPage(1);
  }, [requestedStatus]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const result = rows.filter((r) => {
      const customer =
        typeof r.customer === "object"
          ? r.customer?.name || ""
          : r.customer || r.customerName || "";

      const dress =
        typeof r.dress === "object"
          ? r.dress?.name || ""
          : r.dress || r.dressName || "";

      const matchesSearch =
        !query ||
        [
          rentalId(r),
          customer,
          dress,
          r.phone || r.customerPhone || "",
        ].some((value) => String(value).toLowerCase().includes(query));

      const matchesStatus =
        statusFilter === "All Statuses" ||
        r.status === statusFilter ||
        (statusFilter === "Active" && r.status === "Rented");

      const rawDate = r.pickupDate;
      const rentalDate = rawDate ? new Date(rawDate) : null;
      let matchesDate = true;

      if (dateFilter !== "All Dates") {
        if (!rentalDate || Number.isNaN(rentalDate.getTime())) {
          matchesDate = false;
        } else {
          const date = new Date(
            rentalDate.getFullYear(),
            rentalDate.getMonth(),
            rentalDate.getDate()
          );
          const days = Math.floor((today - date) / 86400000);

          if (dateFilter === "Today") matchesDate = days === 0;
          else if (dateFilter === "Yesterday") matchesDate = days === 1;
          else if (dateFilter === "Last 7 Days") matchesDate = days >= 0 && days < 7;
          else if (dateFilter === "Last 30 Days") matchesDate = days >= 0 && days < 30;
          else if (dateFilter === "This Month") {
            matchesDate =
              date.getMonth() === today.getMonth() &&
              date.getFullYear() === today.getFullYear();
          } else if (dateFilter === "Custom Range") {
            const dateString = rawDate.slice(0, 10);
            matchesDate =
              (!customStart || dateString >= customStart) &&
              (!customEnd || dateString <= customEnd) &&
              Boolean(customStart || customEnd);
          }
        }
      }

      return matchesSearch && matchesStatus && matchesDate;
    });

    const getAmount = (r) => Number(r.totalAmount || r.amount || 0);
    const getDate = (r, field) => {
      const value = new Date(r[field] || r.createdAt || 0).getTime();
      return Number.isNaN(value) ? 0 : value;
    };

    return [...result].sort((a, b) => {
      if (sortBy === "oldest") {
        return getDate(a, "createdAt") - getDate(b, "createdAt");
      }
      if (sortBy === "pickupDate") {
        return getDate(a, "pickupDate") - getDate(b, "pickupDate");
      }
      if (sortBy === "returnDate") {
        return getDate(a, "returnDate") - getDate(b, "returnDate");
      }
      if (sortBy === "highestAmount") return getAmount(b) - getAmount(a);
      if (sortBy === "lowestAmount") return getAmount(a) - getAmount(b);

      return getDate(b, "createdAt") - getDate(a, "createdAt");
    });
  }, [rows, search, statusFilter, dateFilter, sortBy, customStart, customEnd]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const visibleRows = filtered.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const activeCount = rows.filter((r) =>
    ["Active", "Rented"].includes(r.status)
  ).length;
  const returnedCount = rows.filter((r) =>
    ["Returned", "Completed"].includes(r.status)
  ).length;
  const overdueCount = rows.filter((r) => r.status === "Overdue").length;

  function resetFilters() {
    setSearch("");
    setStatusFilter("All Statuses");
    setDateFilter("All Dates");
    setSortBy("newest");
    setCustomStart("");
    setCustomEnd("");
    setPage(1);
  }

  function saveCondition(record, nextStatus) {
    const staff = getStaffProfile();
    const savedRecord = {
      ...record,
      staffId: staff.id || "",
      staffName: staff.name || staff.email || "Staff",
    };

    const isPickup = inspection.mode === "pickup";
    const isReinspection = inspection.mode === "reinspection";
    const now = new Date().toISOString();

    const needsPreparation =
      Boolean(savedRecord.hasDamage) ||
      ["Minor Damage", "Damaged"].includes(savedRecord.condition) ||
      Boolean(savedRecord.cleaningRequired);

    if (isReinspection) {
      const previousHistory = Array.isArray(
        inspection.rental.reinspectionHistory
      )
        ? inspection.rental.reinspectionHistory
        : [];

      const patch = {
        reinspectionHistory: [
          ...previousHistory,
          {
            ...savedRecord,
            staffConfirmed: true,
            recordedAt: savedRecord.recordedAt || now,
          },
        ],
        garmentPrepStatus: needsPreparation ? "Pending" : "Ready",
        garmentPrepUpdatedAt: now,
        garmentPrepUpdatedBy: staff.name || staff.email || "Staff",
      };

      updateRental(inspection.rental.id, null, patch);
    } else {
      const key = isPickup ? "pickupCondition" : "returnCondition";

      const patch = {
        [key]: savedRecord,
        ...(isPickup
          ? { actualPickupDate: now.slice(0, 10) }
          : {
              actualReturnDate: now.slice(0, 10),
              garmentPrepStatus: needsPreparation ? "Pending" : "Ready",
              garmentPrepUpdatedAt: now,
              garmentPrepUpdatedBy: staff.name || staff.email || "Staff",
            }),
      };

      updateRental(inspection.rental.id, nextStatus, patch);
    }

    setInspection(null);
    setSelected(null);
    refresh();
  }
  return (
    <>
      <StaffPageHeader
        title={<span className="inline-flex items-center gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#e9ede5] text-[#5f6f5c]"><CalendarCheck size={22} /></span><span>My Rentals</span></span>}
        subtitle="Manage assigned rentals, inspect dress condition and record handovers and returns."
      />

      <RentalSummary
        totalAssigned={rows.length}
        active={activeCount}
        returned={returnedCount}
        overdue={overdueCount}
      />

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <UpcomingReturns
          rentals={rows}
          onView={(rental) => setSelected(rental)}
        />
        <PickupSchedule
          rentals={rows}
          onView={(rental) => setSelected(rental)}
        />
      </div>

      <section className="card mt-6 space-y-4 p-4">
        <RentalSearch
          value={search}
          onChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
        />

        <RentalFilters
          status={statusFilter}
          dateRange={dateFilter}
          onStatusChange={(value) => {
            setStatusFilter(value);
            setPage(1);
          }}
          onDateRangeChange={(value) => {
            setDateFilter(value);
            setPage(1);
          }}
          onApply={() => setPage(1)}
          onReset={resetFilters}
        />

        {dateFilter === "Custom Range" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-sm text-[var(--text-secondary)]">
              From
              <input
                type="date"
                value={customStart}
                onChange={(event) => {
                  setCustomStart(event.target.value);
                  setPage(1);
                }}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)]"
              />
            </label>
            <label className="text-sm text-[var(--text-secondary)]">
              To
              <input
                type="date"
                value={customEnd}
                min={customStart || undefined}
                onChange={(event) => {
                  setCustomEnd(event.target.value);
                  setPage(1);
                }}
                className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2.5 text-[var(--heading)]"
              />
            </label>
          </div>
        )}

        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-sm text-[var(--text-secondary)]">
            {filtered.length} rental(s) found
          </p>
          <RentalSort
            value={sortBy}
            onChange={(value) => {
              setSortBy(value);
              setPage(1);
            }}
          />
        </div>
      </section>

      <div className="mt-5">
        <StaffRentalsTable
          rentals={visibleRows}
          onView={(rental) => setSelected(rental)}
          onEdit={(rental) => setEditing(rental)}
          onPickup={(rental) =>
            setInspection({ rental, mode: "pickup" })
          }
          onReturn={(rental) =>
            setInspection({ rental, mode: "return" })
          }
        />

        {filtered.length > 0 && (
          <RentalPagination
            page={currentPage}
            totalItems={filtered.length}
            pageSize={pageSize}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
          />
        )}
      </div>

      {filtered.length === 0 && rows.length > 0 && (
        <div className="mt-4 text-center">
          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-semibold text-[var(--primary)]"
          >
            Clear filters
          </button>
        </div>
      )}

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <RentalStatistics rentals={rows} />
        <TopRentalDresses rentals={rows} />
        <RentalQuickActions />
      </div>

      {selected && (
        <RentalDetails
          rental={selected}
          onClose={() => setSelected(null)}
          onInspect={(mode) => setInspection({ rental: selected, mode })}
          onReinspect={(rental) => setInspection({ rental, mode: "reinspection" })}
        />
      )}

      {editing && (
        <EditRentalModal
          rental={editing}
          onClose={() => setEditing(null)}
          onSave={saveRentalEdits}
        />
      )}

      {inspection && (
        <ConditionModal
          rental={inspection.rental}
          mode={inspection.mode}
          onClose={() => setInspection(null)}
          onSave={saveCondition}
        />
      )}
    </>
  );
}
