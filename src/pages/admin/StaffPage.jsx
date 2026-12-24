import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import StaffHeader from "../../components/staff/StaffHeader";
import StaffSummary from "../../components/staff/StaffSummary";
import StaffFilters from "../../components/staff/StaffFilters";
import StaffTable from "../../components/staff/StaffTable";
import StaffPagination from "../../components/staff/StaffPagination";
import BulkActions from "../../components/staff/BulkActions";
import AddStaffModal from "../../components/staff/AddStaffModal";
import EditStaffModal from "../../components/staff/EditStaffModal";
import DeleteStaffModal from "../../components/staff/DeleteStaffModal";
import StaffStatistics from "../../components/staff/StaffStatistics";
import TopPerformers from "../../components/staff/TopPerformers";
import QuickActions from "../../components/staff/QuickActions";
import { exportStaffCSV } from "../../components/staff/StaffReport";
import useNotifications from "../../hooks/useNotifications";

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function getStoredUsers() {
  try {
    const users = JSON.parse(
      localStorage.getItem("smartstock_users") || "[]"
    );

    return Array.isArray(users) ? users : [];
  } catch {
    return [];
  }
}

function saveStoredUsers(users) {
  localStorage.setItem("smartstock_users", JSON.stringify(users));
}

function mapAccountToStaff(user) {
  return {
    id: user.id,
    name: user.fullName || user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    role: String(user.role || "staff").toLowerCase() === "manager"
      ? "Manager"
      : "Staff",
    department: user.department || "Sales",
    status: user.status || "Active",
    joinDate: user.joinDate || user.createdAt?.slice(0, 10) || "",
    image: user.image || "",
  };
}

function readStaffAccounts() {
  return getStoredUsers()
    .filter((user) =>
      ["staff", "manager"].includes(
        String(user.role || "").toLowerCase()
      )
    )
    .map(mapAccountToStaff);
}

export default function StaffPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [staff, setStaff] = useState(() => readStaffAccounts());

  // Search and filters
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All Roles");
  const [status, setStatus] = useState("All Status");
  const [sort, setSort] = useState("Newest First");
  const [department, setDepartment] = useState("All Departments");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  // Selection
  const [selectedIds, setSelectedIds] = useState([]);

  // Modals
  const [addOpen, setAddOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [deletingStaff, setDeletingStaff] = useState(null);

  // Filter staff
  const filteredStaff = useMemo(() => {
    let result = [...staff];

    const searchText = search.toLowerCase().trim();

    if (searchText) {
      result = result.filter((person) =>
        [person.name, person.email, person.phone].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(searchText),
        ),
      );
    }

    if (role !== "All Roles") {
      result = result.filter((person) => person.role === role);
    }

    if (status !== "All Status") {
      result = result.filter((person) => person.status === status);
    }

    if (department !== "All Departments") {
      result = result.filter((person) => person.department === department);
    }

    if (sort === "Newest First") {
      result.sort((a, b) => new Date(b.id) - new Date(a.id));
    } else if (sort === "Oldest First") {
      result.sort((a, b) => new Date(a.id) - new Date(b.id));
    } else if (sort === "Name A-Z") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "Name Z-A") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    return result;
  }, [staff, search, role, status, department, sort]);

  const totalPages = Math.ceil(filteredStaff.length / pageSize);

  const paginatedStaff = filteredStaff.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  // Add a real Staff or Manager account
  const handleAddStaff = async (newStaff) => {
    const users = getStoredUsers();
    const email = newStaff.email.trim().toLowerCase();

    const emailExists = users.some(
      (user) => user.email?.toLowerCase() === email
    );

    if (emailExists) {
      throw new Error("An account with this email already exists.");
    }

    const passwordHash = await hashPassword(newStaff.password);

    const account = {
      id: newStaff.id,
      fullName: newStaff.name,
      name: newStaff.name,
      email,
      passwordHash,
      role: newStaff.role.toLowerCase(),
      phone: newStaff.phone,
      department: newStaff.department,
      status: newStaff.status,
      joinDate: newStaff.joinDate,
      image: newStaff.image,
      createdAt: new Date().toISOString(),
    };

    delete account.password;

    users.push(account);
    saveStoredUsers(users);

    const updatedStaff = mapAccountToStaff(account);
    setStaff((previous) => [updatedStaff, ...previous]);

    addNotification({
      sourceId: `staff-added-${account.id}-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "New Staff Account Created",
      description: `${account.fullName} can now sign in with their account.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "user-round-plus",
    });

    setAddOpen(false);
    setCurrentPage(1);

    return true;
  };

  // Edit account information without changing its password
  const handleEditStaff = (updatedStaff) => {
    const users = getStoredUsers();

    const accountIndex = users.findIndex(
      (user) => String(user.id) === String(updatedStaff.id)
    );

    if (accountIndex === -1) return;

    const originalAccount = users[accountIndex];

    const duplicateEmail = users.some(
      (user, index) =>
        index !== accountIndex &&
        user.email?.toLowerCase() === updatedStaff.email?.toLowerCase()
    );

    if (duplicateEmail) {
      addNotification({
        sourceId: `staff-email-error-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Email Already Exists",
        description: "Another account already uses this email address.",
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "alert-circle",
      });
      return;
    }

    users[accountIndex] = {
      ...originalAccount,
      fullName: updatedStaff.name.trim(),
      name: updatedStaff.name.trim(),
      email: updatedStaff.email.trim().toLowerCase(),
      phone: updatedStaff.phone,
      role: updatedStaff.role.toLowerCase(),
      department: updatedStaff.department,
      status: updatedStaff.status,
      joinDate: updatedStaff.joinDate,
      image: updatedStaff.image || originalAccount.image || "",
    };

    saveStoredUsers(users);

    const updatedAccount = mapAccountToStaff(users[accountIndex]);

    setStaff((previous) =>
      previous.map((person) =>
        String(person.id) === String(updatedStaff.id)
          ? updatedAccount
          : person
      )
    );

    addNotification({
      sourceId: `staff-updated-${updatedStaff.id}-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "Staff Information Updated",
      description: `${updatedStaff.name}'s account information has been updated.`,
      createdAt: new Date().toISOString(),
      target: `/admin/staff/${updatedStaff.id}`,
      icon: "user-round",
    });

    setEditingStaff(null);
  };

  // Delete account from the shared users list
  const handleDeleteStaff = (id) => {
    const users = getStoredUsers();
    const deletedStaff = staff.find(
      (person) => String(person.id) === String(id)
    );

    const updatedUsers = users.filter(
      (user) => String(user.id) !== String(id)
    );

    saveStoredUsers(updatedUsers);
    setStaff((previous) =>
      previous.filter((person) => String(person.id) !== String(id))
    );

    if (deletedStaff) {
      addNotification({
        sourceId: `staff-deleted-${id}-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Staff Account Removed",
        description: `${deletedStaff.name}'s account has been removed.`,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "user-round-minus",
      });
    }

    setSelectedIds((previous) =>
      previous.filter((selectedId) => String(selectedId) !== String(id))
    );

    setDeletingStaff(null);
  };

  // Select one staff member
  const handleSelect = (id, checked) => {
    setSelectedIds((previous) =>
      checked
        ? [...new Set([...previous, id])]
        : previous.filter((item) => item !== id),
    );
  };

  // Select all visible staff
  const handleSelectAll = (checked) => {
    const visibleIds = paginatedStaff.map((person) => person.id);

    setSelectedIds((previous) =>
      checked
        ? [...new Set([...previous, ...visibleIds])]
        : previous.filter((id) => !visibleIds.includes(id)),
    );
  };

  // Bulk status
  const handleBulkStatus = (newStatus) => {
    const selectedStaff = staff.filter((person) =>
      selectedIds.includes(person.id),
    );

    if (selectedStaff.length === 0) return;

    const users = getStoredUsers();
    const updatedUsers = users.map((user) =>
      selectedIds.some((id) => String(id) === String(user.id))
        ? { ...user, status: newStatus }
        : user
    );
    saveStoredUsers(updatedUsers);
    setStaff(readStaffAccounts());

    addNotification({
      sourceId: `staff-bulk-status-${Date.now()}`,
      type: "staff",
      priority:
        newStatus === "Inactive" || newStatus === "On Leave"
          ? "warning"
          : "info",
      title: "Staff Status Updated",
      description: `${selectedStaff.map((person) => person.name).join(", ")} â€” status changed to ${newStatus}.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "users",
    });

    setSelectedIds([]);
  };

  // Bulk department
  const handleBulkDepartment = (newDepartment) => {
    const selectedStaff = staff.filter((person) =>
      selectedIds.includes(person.id),
    );

    if (selectedStaff.length === 0) return;

    const users = getStoredUsers();
    const updatedUsers = users.map((user) =>
      selectedIds.some((id) => String(id) === String(user.id))
        ? { ...user, department: newDepartment }
        : user
    );
    saveStoredUsers(updatedUsers);
    setStaff(readStaffAccounts());

    addNotification({
      sourceId: `staff-bulk-department-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "Staff Department Updated",
      description: `${selectedStaff.map((person) => person.name).join(", ")} assigned to ${newDepartment}.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "users",
    });

    setSelectedIds([]);
  };

  // Export selected staff
  const handleExportSelected = () => {
    const selectedStaff = staff.filter((person) =>
      selectedIds.includes(person.id),
    );

    if (selectedStaff.length === 0) return;

    exportStaffCSV(selectedStaff);

    addNotification({
      sourceId: `staff-export-selected-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "Staff List Exported",
      description: `${selectedStaff.length} selected staff member(s) exported successfully.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "file-spreadsheet",
    });
  };

  // Export all filtered staff
  const handleExportAll = () => {
    if (filteredStaff.length === 0) return;

    exportStaffCSV(filteredStaff);

    addNotification({
      sourceId: `staff-export-all-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "Staff Report Exported",
      description: `${filteredStaff.length} staff member(s) exported successfully.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "file-spreadsheet",
    });
  };

  return (
    <main className="min-h-full p-3 sm:p-5 lg:p-6">
      {/* Header */}
      <StaffHeader onAdd={() => setAddOpen(true)} onExport={handleExportAll} />

      {/* Summary */}
      <StaffSummary staff={staff} />

      {/* Main Table */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        {/* Filters */}
        <div className="p-3 sm:p-4">
          <StaffFilters
            search={search}
            setSearch={(value) => {
              setSearch(value);
              setCurrentPage(1);
            }}
            role={role}
            setRole={(value) => {
              setRole(value);
              setCurrentPage(1);
            }}
            status={status}
            setStatus={(value) => {
              setStatus(value);
              setCurrentPage(1);
            }}
            sort={sort}
            setSort={setSort}
            department={department}
            setDepartment={(value) => {
              setDepartment(value);
              setCurrentPage(1);
            }}
          />

          {/* Bulk Actions */}
          <div className="mb-3">
            <BulkActions
              count={selectedIds.length}
              onExport={handleExportSelected}
              onChangeStatus={handleBulkStatus}
              onAssignDepartment={handleBulkDepartment}
              onClear={() => setSelectedIds([])}
            />
          </div>
        </div>

        {/* Table */}
        <StaffTable
          staff={paginatedStaff}
          selectedIds={selectedIds}
          onSelect={handleSelect}
          onSelectAll={handleSelectAll}
          onView={(person) => navigate(`/admin/staff/${person.id}`)}
          onEdit={setEditingStaff}
          onDelete={setDeletingStaff}
        />

        {/* Pagination */}
        <StaffPagination
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          setPageSize={setPageSize}
          onPageChange={setCurrentPage}
          totalItems={filteredStaff.length}
        />
      </section>

      {/* Bottom Dashboard Sections */}
      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <StaffStatistics staff={staff} />

        <TopPerformers />

        <QuickActions staff={staff} />
      </div>

      {/* Add Modal */}
      <AddStaffModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onSave={handleAddStaff}
      />

      {/* Edit Modal */}
      {editingStaff && (
        <EditStaffModal
          staff={editingStaff}
          onClose={() => setEditingStaff(null)}
          onSave={handleEditStaff}
        />
      )}

      {/* Delete Modal */}
      <DeleteStaffModal
        staff={deletingStaff}
        onClose={() => setDeletingStaff(null)}
        onConfirm={handleDeleteStaff}
      />
    </main>
  );
}

