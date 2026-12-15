import { Database } from "lucide-react";

export default function DataSources({ sources = ["Inventory", "Orders"] }) {
  return (
    <details className="mt-2 text-xs text-[#8B7967]">
      <summary className="cursor-pointer font-medium hover:text-[#A86F25]">
        View sources & data used
      </summary>

      <div className="mt-2 flex flex-wrap gap-2 rounded-lg bg-[#F8F1E7] p-3">
        {sources.map((source) => (
          <span
            key={source}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1"
          >
            <Database size={11} />
            {source}
          </span>
        ))}

        <p className="w-full">
          Demo preview only. In the connected version these sources will be
          retrieved by the secured backend.
        </p>
      </div>
    </details>
  );
}
