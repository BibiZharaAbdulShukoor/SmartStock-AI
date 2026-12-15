import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock3 } from "lucide-react";

import StaffDetails from "../../components/staff/StaffDetails";
import ActivityLogs from "../../components/staff/ActivityLogs";

// Temporary sample records.
// Later this page will retrieve staff by ID from the backend.
const sampleStaff = [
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
];

export default function StaffDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const staff = sampleStaff.find((person) => person.id === Number(id));

  if (!staff) {
    return (
      <main className="min-h-full bg-[var(--background)] p-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--heading)]">
            Staff Member Not Found
          </h2>

          <button
            onClick={() => navigate("/admin/staff")}
            className="mt-4 rounded-xl bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white"
          >
            Back to Staff
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-full bg-[var(--background)] p-3 sm:p-5 lg:p-6">
      <button
        onClick={() => navigate("/admin/staff")}
        className="mb-5 flex items-center gap-2 text-sm font-semibold text-[var(--primary)] hover:underline"
      >
        <ArrowLeft size={17} />
        Back to Staff Management
      </button>

      <div className="mb-5">
        <h1 className="font-serif text-3xl font-bold text-[var(--heading)]">
          Staff Details
        </h1>

        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          View employee information and activity.
        </p>
      </div>

      <div className="space-y-5">
        <StaffDetails
          staff={staff}
          onEdit={() => navigate(`/admin/staff/${staff.id}/edit`)}
        />

        <div>
          <h2 className="mb-3 flex items-center gap-2 font-serif text-xl font-bold text-[var(--heading)]">
            <Clock3 className="text-[var(--primary)]" />
            Recent Activities
          </h2>

          <ActivityLogs />
        </div>
      </div>
    </main>
  );
}
