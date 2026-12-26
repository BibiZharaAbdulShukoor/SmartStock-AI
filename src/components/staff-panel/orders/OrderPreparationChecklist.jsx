const ITEMS = [
  ["sizeChecked", "Size verified"],
  ["colorChecked", "Color verified"],
  ["conditionChecked", "Dress condition inspected"],
  ["accessoriesChecked", "Accessories included"],
  ["packagingChecked", "Packaging completed"],
];
export default function OrderPreparationChecklist({
  value = {},
  onChange,
  disabled = false,
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {ITEMS.map(([key, label]) => (
        <label
          key={key}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] p-3 text-sm"
        >
          <input
            type="checkbox"
            disabled={disabled}
            checked={!!value[key]}
            onChange={(e) => onChange({ ...value, [key]: e.target.checked })}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
export const checklistComplete = (value) =>
  ITEMS.every(([key]) => !!value?.[key]);
