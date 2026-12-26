import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { initializeApp, getApps } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signOut,
  deleteUser,
} from "firebase/auth";

import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../../firebase/firebase";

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

// Convert Firestore account to Staff table format
function mapAccountToStaff(user) {
  const role =
    String(user.role || "staff").toLowerCase() === "manager"
      ? "Manager"
      : "Staff";

  const status =
    String(user.status || "active").toLowerCase() === "active"
      ? "Active"
      : "Inactive";

  return {
    id: user.uid,
    name: user.fullName || user.name || "",
    email: user.email || "",
    phone: user.phone || "",
    role,
    department: user.department || "Sales",
    status,
    joinDate:
      user.joinDate ||
      user.createdAt?.toDate?.()?.toISOString()?.slice(0, 10) ||
      "",
    image: user.image || "",
  };
}

export default function StaffPage() {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();

  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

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

  // Load Staff and Manager accounts from Firestore
  const loadStaff = async () => {
    try {
      setLoading(true);

      const snapshot = await getDocs(collection(db, "users"));

      const staffAccounts = snapshot.docs
        .map((document) => ({
          uid: document.id,
          ...document.data(),
        }))
        .filter((user) =>
          ["staff", "manager"].includes(String(user.role || "").toLowerCase()),
        )
        .map(mapAccountToStaff);

      setStaff(staffAccounts);
    } catch (error) {
      console.error("Error loading staff:", error);

      addNotification({
        sourceId: `staff-load-error-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Unable to Load Staff",
        description: error.message,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "alert-circle",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStaff();
  }, []);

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

    if (sort === "Name A-Z") {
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

  // Create a real Staff or Manager account in Firebase
  const handleAddStaff = async (newStaff) => {
    const email = newStaff.email.trim().toLowerCase();
    const password = newStaff.password;
    const roleValue = newStaff.role.toLowerCase();

    let credential = null;
    let secondaryAuth = null;
    let firestoreCreated = false;

    try {
      // Initialize secondary Firebase app
      const secondaryApp =
        getApps().find((app) => app.name === "StaffAccountCreator") ||
        initializeApp(auth.app.options, "StaffAccountCreator");

      secondaryAuth = getAuth(secondaryApp);

      // Create Firebase Authentication account
      credential = await createUserWithEmailAndPassword(
        secondaryAuth,
        email,
        password,
      );

      const uid = credential.user.uid;

      const account = {
        uid,
        fullName: newStaff.name.trim(),
        name: newStaff.name.trim(),
        email,
        role: roleValue,
        phone: newStaff.phone || "",
        department: newStaff.department || "Sales",
        status: newStaff.status === "Active" ? "active" : "inactive",
        joinDate: newStaff.joinDate || "",
        image: newStaff.image || "",
        createdAt: serverTimestamp(),
      };

      // Save profile in Firestore
      await setDoc(doc(db, "users", uid), account);

      firestoreCreated = true;

      // Sign out only the secondary authentication
      await signOut(secondaryAuth);

      // Update the table
      const updatedStaff = {
        ...account,
        id: uid,
        status: newStaff.status,
        createdAt: new Date().toISOString(),
      };

      setStaff((previous) => [updatedStaff, ...previous]);

      addNotification({
        sourceId: `staff-added-${uid}-${Date.now()}`,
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
    } catch (error) {
      console.error("Firebase Staff Creation Error:", error);

      // Clean up the account if Firestore creation failed
      if (credential?.user && !firestoreCreated) {
        try {
          await deleteUser(credential.user);
        } catch (cleanupError) {
          console.error("Firebase account cleanup error:", cleanupError);
        }
      }

      let errorMessage = error.message;

      if (error.code === "auth/email-already-in-use") {
        errorMessage =
          "This email is already registered in Firebase Authentication.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "The password is too weak. Use at least 6 characters.";
      } else if (error.code === "permission-denied") {
        errorMessage =
          "Firestore permission denied. Please check your Firestore Rules.";
      }

      addNotification({
        sourceId: `staff-error-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Staff Account Creation Failed",
        description: errorMessage,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "alert-circle",
      });

      throw new Error(errorMessage);
    }
  };

  // Edit Staff information in Firestore
  const handleEditStaff = async (updatedStaff) => {
    try {
      const uid = updatedStaff.id;

      const updatedData = {
        fullName: updatedStaff.name.trim(),
        name: updatedStaff.name.trim(),
        phone: updatedStaff.phone || "",
        role: updatedStaff.role.toLowerCase(),
        department: updatedStaff.department || "Sales",
        status: updatedStaff.status === "Active" ? "active" : "inactive",
        joinDate: updatedStaff.joinDate || "",
        image: updatedStaff.image || "",
      };

      await updateDoc(doc(db, "users", uid), updatedData);

      setStaff((previous) =>
        previous.map((person) =>
          String(person.id) === String(uid)
            ? {
                ...person,
                ...updatedStaff,
              }
            : person,
        ),
      );

      addNotification({
        sourceId: `staff-updated-${uid}-${Date.now()}`,
        type: "staff",
        priority: "info",
        title: "Staff Information Updated",
        description: `${updatedStaff.name}'s account information has been updated.`,
        createdAt: new Date().toISOString(),
        target: `/admin/staff/${uid}`,
        icon: "user-round",
      });

      setEditingStaff(null);
    } catch (error) {
      console.error("Staff update error:", error);

      addNotification({
        sourceId: `staff-update-error-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Staff Update Failed",
        description: error.message,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "alert-circle",
      });
    }
  };

  // Delete Staff document from Firestore
  const handleDeleteStaff = async (id) => {
    try {
      const deletedStaff = staff.find(
        (person) => String(person.id) === String(id),
      );

      await deleteDoc(doc(db, "users", id));

      setStaff((previous) =>
        previous.filter((person) => String(person.id) !== String(id)),
      );

      if (deletedStaff) {
        addNotification({
          sourceId: `staff-deleted-${id}-${Date.now()}`,
          type: "staff",
          priority: "warning",
          title: "Staff Profile Removed",
          description: `${deletedStaff.name}'s Firestore profile has been removed.`,
          createdAt: new Date().toISOString(),
          target: "/admin/staff",
          icon: "user-round-minus",
        });
      }

      setSelectedIds((previous) =>
        previous.filter((selectedId) => String(selectedId) !== String(id)),
      );

      setDeletingStaff(null);
    } catch (error) {
      console.error("Staff deletion error:", error);

      addNotification({
        sourceId: `staff-delete-error-${Date.now()}`,
        type: "staff",
        priority: "warning",
        title: "Staff Delete Failed",
        description: error.message,
        createdAt: new Date().toISOString(),
        target: "/admin/staff",
        icon: "alert-circle",
      });
    }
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

  // Bulk update Staff status in Firestore
  const handleBulkStatus = async (newStatus) => {
    const selectedStaff = staff.filter((person) =>
      selectedIds.includes(person.id),
    );

    if (selectedStaff.length === 0) return;

    const firestoreStatus = newStatus === "Active" ? "active" : "inactive";

    try {
      await Promise.all(
        selectedStaff.map((person) =>
          updateDoc(doc(db, "users", person.id), {
            status: firestoreStatus,
          }),
        ),
      );

      setStaff((previous) =>
        previous.map((person) =>
          selectedIds.includes(person.id)
            ? {
                ...person,
                status: newStatus,
              }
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
    } catch (error) {
      console.error("Bulk status update error:", error);
    }
  };

  // Bulk update Staff department in Firestore
  const handleBulkDepartment = async (newDepartment) => {
    const selectedStaff = staff.filter((person) =>
      selectedIds.includes(person.id),
    );

    if (selectedStaff.length === 0) return;

    try {
      await Promise.all(
        selectedStaff.map((person) =>
          updateDoc(doc(db, "users", person.id), {
            department: newDepartment,
          }),
        ),
      );

      setStaff((previous) =>
        previous.map((person) =>
          selectedIds.includes(person.id)
            ? {
                ...person,
                department: newDepartment,
              }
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
    } catch (error) {
      console.error("Bulk department update error:", error);
    }
  };

  // Export selected Staff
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

  // Export all filtered Staff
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
        {loading ? (
          <div className="p-8 text-center text-[var(--text-secondary)]">
            Loading staff...
          </div>
        ) : (
          <StaffTable
            staff={paginatedStaff}
            selectedIds={selectedIds}
            onSelect={handleSelect}
            onSelectAll={handleSelectAll}
            onView={(person) => navigate(`/admin/staff/${person.id}`)}
            onEdit={setEditingStaff}
            onDelete={setDeletingStaff}
          />
        )}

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
