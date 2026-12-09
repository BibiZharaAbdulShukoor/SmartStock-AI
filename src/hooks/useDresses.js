import { useEffect, useState } from "react";
import initialDresses from "../data/initialDresses";

const STORAGE_KEY = "smartstock_dresses";

export default function useDresses() {
  const [dresses, setDresses] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialDresses;
    } catch {
      return initialDresses;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dresses));
  }, [dresses]);

  const addDress = (dress) => {
    const newDress = {
      ...dress,
      id: globalThis.crypto?.randomUUID?.() || String(Date.now()),
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setDresses((current) => [newDress, ...current]);
    return newDress;
  };

  const updateDress = (id, updates) => {
    setDresses((current) =>
      current.map((dress) =>
        String(dress.id) === String(id) ? { ...dress, ...updates } : dress
      )
    );
  };

  const deleteDress = (id) => {
    setDresses((current) =>
      current.filter((dress) => String(dress.id) !== String(id))
    );
  };

  const deleteMany = (ids) => {
    const selected = new Set(ids.map(String));
    setDresses((current) =>
      current.filter((dress) => !selected.has(String(dress.id)))
    );
  };

  return { dresses, addDress, updateDress, deleteDress, deleteMany };
}
