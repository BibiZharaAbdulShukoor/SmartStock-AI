import { PackageSearch } from "lucide-react";
import { mutedText } from "./catalogStyles";

export function CatalogHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--light-beige)] text-[var(--primary)]">
            <PackageSearch size={23} />
          </div>

          <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Dresses Catalog
          </h1>
        </div>

        <p className={`mt-1 text-sm ${mutedText}`}>
          Explore and discover your boutique's dress collection.
        </p>
      </div>
    </div>
  );
}
