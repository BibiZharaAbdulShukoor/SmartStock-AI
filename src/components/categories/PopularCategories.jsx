import { Star } from "lucide-react";

const popular = [
  {
    name: "Evening Dress",
    percentage: 32,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400",
  },
  {
    name: "Party Dress",
    percentage: 28,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
  },
  {
    name: "Bridal Dress",
    percentage: 22,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400",
  },
];

export default function PopularCategories() {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm transition-colors duration-300">
      <h2 className="mb-5 flex items-center gap-2 font-serif text-lg font-semibold text-[var(--heading)]">
        <Star className="fill-[var(--primary)] text-[var(--primary)]" />
        Popular Categories
      </h2>

      <div className="flex gap-4">
        <img
          src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500"
          alt="Popular evening gown"
          className="hidden h-[220px] w-[42%] rounded-xl object-cover sm:block"
        />

        <div className="flex flex-1 flex-col justify-center gap-5">
          {popular.map((item) => (
            <div key={item.name}>
              <div className="flex justify-between gap-2">
                <p className="text-sm font-semibold text-[var(--heading)]">
                  {item.name}
                </p>

                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  {item.percentage}%
                </span>
              </div>

              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                of inventory
              </p>

              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[var(--light-beige)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--champagne)]"
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
