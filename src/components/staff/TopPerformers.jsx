import { Star, Trophy } from "lucide-react";

const performers = [
  {
    name: "Sara Ahmadzai",
    image: "https://i.pravatar.cc/100?img=47",
    score: 98,
  },
  {
    name: "Zahra Mohammadi",
    image: "https://i.pravatar.cc/100?img=44",
    score: 95,
  },
  {
    name: "Fatima Karimi",
    image: "https://i.pravatar.cc/100?img=49",
    score: 92,
  },
];

export default function TopPerformers() {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-bold text-[var(--heading)]">
        <Star
          size={21}
          className="fill-[var(--champagne)] text-[var(--primary)]"
        />
        Top Performers
      </h3>

      <div className="space-y-4">
        {performers.map((person, index) => (
          <div key={person.name} className="flex items-center gap-2">
            <span className="w-4 text-xs font-bold text-[var(--primary)]">
              {index + 1}
            </span>

            <img
              src={person.image}
              alt={person.name}
              className="h-9 w-9 rounded-full border-2 border-[var(--border)] object-cover"
            />

            <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[var(--heading)]">
              {person.name}
            </span>

            <div className="h-2 w-20 overflow-hidden rounded-full bg-[var(--light-beige)] sm:w-24">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--champagne)]"
                style={{ width: `${person.score}%` }}
              />
            </div>

            <span className="w-9 text-right text-xs font-bold text-[var(--heading)]">
              {person.score}%
            </span>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-center gap-1 text-[10px] text-[var(--text-secondary)]">
        <Trophy size={12} />
        Demo scores — connect verified performance metrics later.
      </p>
    </section>
  );
}
