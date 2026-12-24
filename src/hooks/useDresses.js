import { useEffect, useState } from "react";
import initialDresses from "../data/dresses.json";

import {
  DRESSES_KEY,
  getDresses,
  saveDresses as saveDressesToStorage,
} from "../services/storage/dressStorage";

const INVENTORY_UPDATED_EVENT = "smartstock:inventory-updated";

// Normalize size and color options
const normalizeOptions = (options, type = "size") => {
  if (!Array.isArray(options)) {
    if (options === undefined || options === null || options === "") {
      return [];
    }

    return [String(options).trim()].filter(Boolean);
  }

  const result = options
    .map((option) => {
      if (typeof option === "string" || typeof option === "number") {
        return String(option).trim();
      }

      if (option && typeof option === "object") {
        const keys =
          type === "color"
            ? ["name", "label", "value", "color", "colorName", "title"]
            : ["name", "label", "value", "size", "sizeName", "title"];

        for (const key of keys) {
          if (
            option[key] !== undefined &&
            option[key] !== null &&
            String(option[key]).trim() !== ""
          ) {
            return String(option[key]).trim();
          }
        }
      }

      return "";
    })
    .filter(Boolean);

  return [...new Set(result)];
};

// Normalize dress and preserve variant inventory
const normalizeDress = (dress) => {
  if (!dress || typeof dress !== "object") {
    return dress;
  }

  const rawSizes =
    dress.sizes ??
    dress.sizeOptions ??
    dress.availableSizes ??
    (dress.size ? [dress.size] : []);

  const rawColors =
    dress.colors ??
    dress.colorOptions ??
    dress.availableColors ??
    (dress.color ? [dress.color] : []);

  const sizes = normalizeOptions(rawSizes, "size");
  const colors = normalizeOptions(rawColors, "color");

  let variants = Array.isArray(dress.variants)
    ? dress.variants.map((variant) => ({
        color: String(variant.color || "").trim(),
        size: String(variant.size || "").trim(),
        quantity: Math.max(0, Math.floor(Number(variant.quantity) || 0)),
      }))
    : [];

  // Migrate old dresses without variants
  if (variants.length === 0 && colors.length && sizes.length) {
    const oldQuantity = Math.max(0, Math.floor(Number(dress.quantity) || 0));

    let quantityAssigned = false;

    variants = colors.flatMap((color) =>
      sizes.map((size) => {
        const quantity = quantityAssigned ? 0 : oldQuantity;

        if (!quantityAssigned && oldQuantity > 0) {
          quantityAssigned = true;
        }

        return {
          color,
          size,
          quantity,
        };
      }),
    );
  }

  // Remove invalid and duplicate variants
  const variantMap = new Map();

  variants.forEach((variant) => {
    if (!variant.color || !variant.size) return;

    const key = `${variant.color}__${variant.size}`;

    variantMap.set(key, variant);
  });

  variants = Array.from(variantMap.values());

  const totalQuantity = variants.length
    ? variants.reduce((total, variant) => total + variant.quantity, 0)
    : Math.max(0, Math.floor(Number(dress.quantity) || 0));

  return {
    ...dress,
    sizes,
    colors,
    size: sizes[0] || dress.size || "",
    color: colors[0] || dress.color || "",
    variants,
    quantity: totalQuantity,
  };
};

// Read dresses from Storage Service
const getInitialDresses = () => {
  try {
    const saved = localStorage.getItem(DRESSES_KEY);

    if (saved === null) {
      return initialDresses.map(normalizeDress);
    }

    const parsed = JSON.parse(saved);

    if (Array.isArray(parsed)) {
      const storedDresses = getDresses();

      return storedDresses.map(normalizeDress);
    }

    return initialDresses.map(normalizeDress);
  } catch (error) {
    console.error("Failed to load dresses:", error);

    return initialDresses.map(normalizeDress);
  }
};

// Save dresses using Storage Service
const saveDresses = (dresses) => {
  try {
    const normalized = dresses.map(normalizeDress);

    saveDressesToStorage(normalized);

    window.dispatchEvent(new CustomEvent(INVENTORY_UPDATED_EVENT));
  } catch (error) {
    console.error("Failed to save dresses:", error);
  }
};

export default function useDresses() {
  const [dresses, setDresses] = useState(getInitialDresses);

  useEffect(() => {
    saveDresses(dresses);
  }, [dresses]);

  // Add dress
  const addDress = (dress) => {
    const normalizedDress = normalizeDress(dress);

    const newDress = {
      ...normalizedDress,
      id: globalThis.crypto?.randomUUID?.() || String(Date.now()),
      createdAt: new Date().toISOString(),
    };

    setDresses((current) => [newDress, ...current]);

    return newDress;
  };

  // Update dress
  const updateDress = (id, updates) => {
    setDresses((current) =>
      current.map((dress) =>
        String(dress.id) === String(id)
          ? normalizeDress({
              ...dress,
              ...updates,
              updatedAt: new Date().toISOString(),
            })
          : dress,
      ),
    );
  };

  // Delete one dress
  const deleteDress = (id) => {
    setDresses((current) =>
      current.filter((dress) => String(dress.id) !== String(id)),
    );
  };

  // Delete multiple dresses
  const deleteMany = (ids) => {
    const selected = new Set(ids.map(String));

    setDresses((current) =>
      current.filter((dress) => !selected.has(String(dress.id))),
    );
  };

  return {
    dresses,
    addDress,
    updateDress,
    deleteDress,
    deleteMany,
  };
}
