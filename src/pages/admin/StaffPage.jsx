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

// Sample Staff Data
const initialStaff = [
  {
    id: 1,
    name: "Sara Ahmadzai",
    email: "sara@smartstock.com",
    phone: "+93 70 123 4567",
    role: "Admin",
    department: "Management",
    status: "Active",
    joinDate: "Jan 15, 2025",
    image: "https://i.pravatar.cc/100?img=47",
  },
  {
    id: 2,
    name: "Zahra Mohammadi",
    email: "zahra@smartstock.com",
    phone: "+93 77 987 6543",
    role: "Manager",
    department: "Sales",
    status: "Active",
    joinDate: "Feb 10, 2025",
    image: "https://i.pravatar.cc/100?img=44",
  },
  {
    id: 3,
    name: "Fatima Karimi",
    email: "fatima@smartstock.com",
    phone: "+93 78 111 2233",
    role: "Staff",
    department: "Sales",
    status: "Active",
    joinDate: "Mar 5, 2025",
    image: "https://i.pravatar.cc/100?img=49",
  },
  {
    id: 4,
    name: "Amina Rahimi",
    email: "amina@smartstock.com",
    phone: "+93 79 444 5566",
    role: "Staff",
    department: "Inventory",
    status: "On Leave",
    joinDate: "Apr 12, 2025",
    image: "https://i.pravatar.cc/100?img=45",
  },
  {
    id: 5,
    name: "Roya Sultani",
    email: "roya@smartstock.com",
    phone: "+93 71 555 6677",
    role: "Staff",
    department: "Operations",
    status: "Active",
    joinDate: "May 20, 2025",
    image: "https://i.pravatar.cc/100?img=48",
  },
  {
    id: 6,
    name: "Hamed Noori",
    email: "hamed@smartstock.com",
    phone: "+93 76 222 3344",
    role: "Staff",
    department: "Customer Support",
    status: "Active",
    joinDate: "Jun 8, 2025",
    image: "https://i.pravatar.cc/100?img=12",
  },
  {
    id: 7,
    name: "Mohammad Ali",
    email: "mohammad@smartstock.com",
    phone: "+93 74 888 9900",
    role: "Staff",
    department: "Warehouse",
    status: "Active",
    joinDate: "Jun 25, 2025",
    image: "https://i.pravatar.cc/100?img=13",
  },
  {
    id: 8,
    name: "Laila Hashimi",
    email: "laila@smartstock.com",
    phone: "+93 73 555 1122",
    role: "Staff",
    department: "Sales",
    status: "Inactive",
    joinDate: "Jul 16, 2025",
    image: "https://i.pravatar.cc/100?img=32",
  },
  {
    id: 9,
    name: "Maryam Ahmadi",
    email: "maryam@smartstock.com",
    phone: "+93 70 222 3344",
    role: "Manager",
    department: "Inventory",
    status: "Active",
    joinDate: "Aug 5, 2025",
    image: "https://i.pravatar.cc/100?img=25",
  },
  {
    id: 10,
    name: "Omid Farhadi",
    email: "omid@smartstock.com",
    phone: "+93 78 333 4455",
    role: "Staff",
    department: "Marketing",
    status: "Active",
    joinDate: "Sep 12, 2025",
    image: "https://i.pravatar.cc/100?img=11",
  },
  {
    id: 11,
    name: "Nadia Safi",
    email: "nadia@smartstock.com",
    phone: "+93 77 111 2233",
    role: "Staff",
    department: "Sales",
    status: "Active",
    joinDate: "Oct 3, 2025",
    image: "https://i.pravatar.cc/100?img=26",
  },
  {
    id: 12,
    name: "Bilal Ahmad",
    email: "bilal@smartstock.com",
    phone: "+93 79 555 6677",
    role: "Manager",
    department: "Operations",
    status: "Active",
    joinDate: "Nov 18, 2025",
    image: "https://i.pravatar.cc/100?img=14",
  },
];

export default function StaffPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [staff, setStaff] = useState(initialStaff);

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

  // Add staff
  const handleAddStaff = (newStaff) => {
    setStaff((previous) => [newStaff, ...previous]);

    addNotification({
      sourceId: `staff-added-${newStaff.id}-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "New Staff Added",
      description: `${newStaff.name} has been added to the staff list.`,
      createdAt: new Date().toISOString(),
      target: "/admin/staff",
      icon: "user-round-plus",
    });

    setAddOpen(false);
    setCurrentPage(1);
  };

  // Edit staff
  const handleEditStaff = (updatedStaff) => {
    const originalStaff = staff.find((person) => person.id === updatedStaff.id);

    setStaff((previous) =>
      previous.map((person) =>
        person.id === updatedStaff.id ? updatedStaff : person,
      ),
    );

    addNotification({
      sourceId: `staff-updated-${updatedStaff.id}-${Date.now()}`,
      type: "staff",
      priority: "info",
      title: "Staff Information Updated",
      description: `${updatedStaff.name}'s staff information has been updated.`,
      createdAt: new Date().toISOString(),
      target: `/admin/staff/${updatedStaff.id}`,
      icon: "user-round",
    });

    setEditingStaff(null);
  };

  // Delete staff
  const handleDeleteStaff = (id) => {
    const deletedStaff = staff.find((person) => person.id === id);

    setStaff((previous) => previous.filter((person) => person.id !== id));

    if (deletedStaff) {
      addNotification({
        sourceId: `staff-deleted-${id}-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Staff Member Removed",
        description: `${deletedStaff.name} has been removed from the staff list.`,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "user-round-minus",
      });
    }

    setSelectedIds((previous) =>
      previous.filter((selectedId) => selectedId !== id),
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

    setStaff((previous) =>
      previous.map((person) =>
        selectedIds.includes(person.id)
          ? { ...person, status: newStatus }
          : person,
      ),
    );

    addNotification({
      sourceId: `staff-bulk-status-${Date.now()}`,
      type: "staff",
      priority:
        newStatus === "Inactive" || newStatus === "On Leave"
          ? "warning"
          : "info",
      title: "Staff Status Updated",
      description: `${selectedStaff.map((person) => person.name).join(", ")} — status changed to ${newStatus}.`,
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

    setStaff((previous) =>
      previous.map((person) =>
        selectedIds.includes(person.id)
          ? { ...person, department: newDepartment }
          : person,
      ),
    );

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
