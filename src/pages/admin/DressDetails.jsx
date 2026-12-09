import { ArrowLeft, Pencil } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import useDresses from "../../hooks/useDresses";
import StockBadge from "../../components/dresses/StockBadge";
import { formatPrice, COLOR_HEX } from "../../utils/dressUtils";

export default function DressDetails() {
  const { id } = useParams();
  const { dresses } = useDresses();
  const navigate = useNavigate();

  const dress = dresses.find((item) => String(item.id) === String(id));

  if (!dress) {
    return (
      <main className="min-h-screen bg-[var(--background)] p-8">
        <h1 className="text-2xl font-semibold text-[var(--heading)]">
          Dress not found
        </h1>

        <button
          onClick={() => navigate("/admin/dresses")}
          className="mt-4 text-[var(--primary)] underline"
        >
          Back to dresses
        </button>
      </main>
    );
  }

  const details = [
    ["SKU / Product Code", dress.sku],
    ["Category", dress.category],
    ["Size", dress.size],
    ["Color", dress.color],
    ["Price", formatPrice(dress.price)],
    ["Quantity", dress.quantity],
    ["Date Added", dress.createdAt || "—"],
  ];

  return (
    <main className="min-h-screen bg-[var(--background)] p-4 transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/admin/dresses"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] transition-colors hover:text-[var(--primary-hover)]"
        >
          <ArrowLeft size={17} />
          Back to Dresses
        </Link>

        <section className="grid overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm transition-colors duration-300 md:grid-cols-2">
          <div className="min-h-[420px] bg-[var(--light-beige)] p-5">
            <img
              src={dress.image || "https://placehold.co/600x800?text=Dress"}
              alt={dress.name}
              className="h-full max-h-[620px] w-full rounded-xl object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/600x800?text=Dress";
              }}
            />
          </div>

          <div className="p-6 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              Dress Details
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold text-[var(--heading)]">
              {dress.name}
            </h1>

            <p className="mt-2 text-2xl font-semibold text-[var(--primary)]">
              {formatPrice(dress.price)}
            </p>

            <div className="mt-5">
              <StockBadge quantity={dress.quantity} />
            </div>

            <p className="mt-6 text-sm leading-7 text-[var(--text-secondary)]">
              {dress.description || "No description provided."}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-6">
              {details.map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {label}
                  </p>

                  <p className="mt-1 text-sm font-semibold text-[var(--heading)]">
                    {value}
                  </p>
                </div>
              ))}

              <div>
                <p className="text-xs text-[var(--text-secondary)]">
                  Color sample
                </p>

                <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-[var(--heading)]">
                  <span
                    className="h-4 w-4 rounded-full border border-[var(--border)]"
                    style={{
                      backgroundColor: COLOR_HEX[dress.color] || "#DDD",
                    }}
                  />
                  {dress.color}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={`/admin/dresses/${dress.id}/edit`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-hover)]"
              >
                <Pencil size={16} />
                Edit Dress
              </Link>

              <Link
                to="/admin/dresses"
                className="rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--light-beige)]"
              >
                Back to Dresses
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
