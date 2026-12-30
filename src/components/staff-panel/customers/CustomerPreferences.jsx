export default function CustomerPreferences({ preferences = {}, onChange, readOnly = false }) {
  const fields = [
    ["colors", "Favorite Colors"],
    ["sizes", "Preferred Sizes"],
    ["categories", "Preferred Categories"],
    ["styles", "Preferred Styles"],
  ];

  return (
    <section className="rounded-xl border border-[var(--border)] p-4">
      <h3 className="mb-3 font-semibold">Customer Preferences</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map(([key, label]) => (
          <label key={key} className="text-sm">
            <span className="mb-1 block text-[var(--text-secondary)]">{label}</span>
            {readOnly ? (
              <p>{Array.isArray(preferences[key]) ? preferences[key].join(", ") || "—" : preferences[key] || "—"}</p>
            ) : (
              <input
                value={Array.isArray(preferences[key]) ? preferences[key].join(", ") : preferences[key] || ""}
                onChange={e => onChange?.({ ...preferences, [key]: e.target.value.split(",").map(x => x.trim()).filter(Boolean) })}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2"
              />
            )}
          </label>
        ))}
      </div>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">Special Requirements</p>
      {readOnly ? (
        <p>{preferences.specialRequirements || "—"}</p>
      ) : (
        <textarea value={preferences.specialRequirements || ""} onChange={e => onChange?.({ ...preferences, specialRequirements: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3" rows={2}/>
      )}
    </section>
  );
}
