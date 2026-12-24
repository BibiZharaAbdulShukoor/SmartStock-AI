export const DRESSES_KEY = "smartstock_dresses";

export const STOCK_HISTORY_KEY = "smartstock_stock_history";

export const INVENTORY_UPDATED_EVENT = "smartstock:inventory-updated";

function isStorageAvailable() {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

function readStorage(key) {
  if (!isStorageAvailable()) {
    return [];
  }

  try {
    const savedData = localStorage.getItem(key);

    // No saved information means there are currently no records.
    if (!savedData) {
      return [];
    }

    const parsedData = JSON.parse(savedData);

    // Inventory records must always be stored as an array.
    if (!Array.isArray(parsedData)) {
      console.error(`Invalid storage format for "${key}".`);

      return [];
    }

    return parsedData;
  } catch (error) {
    console.error(`Failed to read "${key}" from LocalStorage:`, error);

    return [];
  }
}

function writeStorage(key, data) {
  if (!isStorageAvailable()) {
    throw new Error("LocalStorage is not available.");
  }

  if (!Array.isArray(data)) {
    throw new Error("Storage data must be an array.");
  }

  try {
    localStorage.setItem(key, JSON.stringify(data));

    return true;
  } catch (error) {
    console.error(`Failed to save "${key}" in LocalStorage:`, error);

    throw error;
  }
}

function notifyInventoryUpdated() {
  if (typeof window === "undefined") {
    return;
  }

  window.dispatchEvent(new CustomEvent(INVENTORY_UPDATED_EVENT));
}

function validateQuantity(quantity) {
  const parsedQuantity = Number(quantity);

  if (
    !Number.isFinite(parsedQuantity) ||
    !Number.isInteger(parsedQuantity) ||
    parsedQuantity < 0
  ) {
    throw new Error("Quantity must be a valid non-negative integer.");
  }

  return parsedQuantity;
}

function getDressIdentifier(dress) {
  return dress?.id ?? dress?._id ?? dress?.dressId ?? null;
}

import initialDresses from "../../data/initialDresses";

export function getDresses() {
  if (!isStorageAvailable()) {
    return initialDresses;
  }

  try {
    const savedData = localStorage.getItem(DRESSES_KEY);

    if (savedData === null) {
      return initialDresses;
    }

    const parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) {
      console.error("Invalid dresses storage format.");
      return initialDresses;
    }

    return parsedData;
  } catch (error) {
    console.error("Failed to read dresses:", error);
    return initialDresses;
  }
}

export function saveDresses(dresses) {
  if (!Array.isArray(dresses)) {
    throw new Error("Dresses must be provided as an array.");
  }

  writeStorage(DRESSES_KEY, dresses);

  notifyInventoryUpdated();

  return dresses;
}

export function getDressById(dressId) {
  if (dressId === null || dressId === undefined) {
    return null;
  }

  const dresses = getDresses();

  return (
    dresses.find(
      (dress) => String(getDressIdentifier(dress)) === String(dressId),
    ) ?? null
  );
}

export function getStockHistory() {
  return readStorage(STOCK_HISTORY_KEY);
}

export function saveStockHistory(history) {
  if (!Array.isArray(history)) {
    throw new Error("Stock history must be provided as an array.");
  }

  writeStorage(STOCK_HISTORY_KEY, history);

  notifyInventoryUpdated();

  return history;
}

export function getDressStockHistory(dressId) {
  if (dressId === null || dressId === undefined) {
    return [];
  }

  return getStockHistory().filter(
    (record) => String(record.dressId) === String(dressId),
  );
}

export function recordStockMovement({
  dressId,
  movementType,
  previousQuantity,
  changedQuantity,
  newQuantity,
  note = "",
}) {
  if (dressId === null || dressId === undefined) {
    throw new Error("A valid dress ID is required.");
  }

  if (!movementType || typeof movementType !== "string") {
    throw new Error("Movement type is required.");
  }

  const previous = validateQuantity(previousQuantity);
  const next = validateQuantity(newQuantity);
  const changed = Number(changedQuantity);

  if (!Number.isInteger(changed)) {
    throw new Error("Changed quantity must be an integer.");
  }

  // Verify that the movement calculation is mathematically correct.
  if (previous + changed !== next) {
    throw new Error("Stock movement quantities do not match.");
  }

  const history = getStockHistory();

  const newRecord = {
    id: crypto.randomUUID(),
    dressId,
    movementType,
    previousQuantity: previous,
    changedQuantity: changed,
    newQuantity: next,
    date: new Date().toISOString(),
    note: String(note).trim(),
  };

  const updatedHistory = [newRecord, ...history];

  writeStorage(STOCK_HISTORY_KEY, updatedHistory);

  notifyInventoryUpdated();

  return newRecord;
}

export function updateDressQuantity(
  dressId,
  newQuantity,
  movementType = "ADJUSTMENT",
  note = "",
) {
  if (dressId === null || dressId === undefined) {
    throw new Error("A valid dress ID is required.");
  }

  const validatedNewQuantity = validateQuantity(newQuantity);

  const dresses = getDresses();

  // Find the selected dress in the shared database.
  const dressIndex = dresses.findIndex(
    (dress) => String(getDressIdentifier(dress)) === String(dressId),
  );

  if (dressIndex === -1) {
    throw new Error("The selected dress could not be found.");
  }

  const selectedDress = dresses[dressIndex];

  // Read the previous quantity using the supported quantity fields.
  const previousQuantity = validateQuantity(
    selectedDress.quantity ??
      selectedDress.stock ??
      selectedDress.totalQuantity ??
      0,
  );

  // Calculate the difference between the old and new quantities.
  const changedQuantity = validatedNewQuantity - previousQuantity;

  // There is no reason to create a history record for an unchanged value.
  if (changedQuantity === 0) {
    return {
      dress: selectedDress,
      history: null,
      changed: false,
    };
  }

  // Preserve the original collection in case a later operation fails.
  const previousDresses = dresses;

  // Update the selected dress without changing other dress properties.
  const updatedDress = {
    ...selectedDress,
    quantity: validatedNewQuantity,
    updatedAt: new Date().toISOString(),
  };

  const updatedDresses = [...dresses];

  updatedDresses[dressIndex] = updatedDress;

  // Read the previous history before attempting the update.
  const previousHistory = getStockHistory();

  const newHistoryRecord = {
    id: crypto.randomUUID(),
    dressId,
    movementType,
    previousQuantity,
    changedQuantity,
    newQuantity: validatedNewQuantity,
    date: new Date().toISOString(),
    note: String(note).trim(),
  };

  try {
    // Save the new dress quantity first.
    writeStorage(DRESSES_KEY, updatedDresses);

    // Save the corresponding stock movement.
    writeStorage(STOCK_HISTORY_KEY, [newHistoryRecord, ...previousHistory]);

    // Notify other application components after both saves succeed.
    notifyInventoryUpdated();

    return {
      dress: updatedDress,
      history: newHistoryRecord,
      changed: true,
    };
  } catch (error) {
    // Restore the original dress collection if the history update fails.
    try {
      writeStorage(DRESSES_KEY, previousDresses);
    } catch (rollbackError) {
      console.error(
        "Failed to restore the previous dress data:",
        rollbackError,
      );
    }

    throw error;
  }
}

export function bulkUpdateDressQuantities(updates, note = "") {
  if (!Array.isArray(updates) || updates.length === 0) {
    throw new Error("At least one dress update is required.");
  }

  const previousDresses = getDresses();
  const previousHistory = getStockHistory();

  const updatedDresses = [...previousDresses];
  const newHistoryRecords = [];
  const processedIds = new Set();

  // Validate every update and prepare the new data in memory first.
  updates.forEach((update) => {
    const dressId = update?.dressId ?? update?.id;

    if (dressId === null || dressId === undefined) {
      throw new Error("Every dress must have a valid ID.");
    }

    const idKey = String(dressId);

    if (processedIds.has(idKey)) {
      throw new Error("A dress cannot be updated more than once.");
    }

    processedIds.add(idKey);

    const newQuantity = validateQuantity(update.newQuantity);

    const dressIndex = updatedDresses.findIndex(
      (dress) => String(getDressIdentifier(dress)) === idKey,
    );

    if (dressIndex === -1) {
      throw new Error(`Dress with ID "${idKey}" could not be found.`);
    }

    const selectedDress = updatedDresses[dressIndex];

    const previousQuantity = validateQuantity(
      selectedDress.quantity ??
        selectedDress.stock ??
        selectedDress.totalQuantity ??
        0,
    );

    const changedQuantity = newQuantity - previousQuantity;

    // Skip dresses whose quantity has not changed.
    if (changedQuantity === 0) {
      return;
    }

    updatedDresses[dressIndex] = {
      ...selectedDress,
      quantity: newQuantity,
      updatedAt: new Date().toISOString(),
    };

    newHistoryRecords.push({
      id: crypto.randomUUID(),
      dressId,
      movementType: "ADJUSTMENT",
      previousQuantity,
      changedQuantity,
      newQuantity,
      date: new Date().toISOString(),
      note: String(update.note ?? note).trim(),
    });
  });

  // Nothing needs to be saved when all quantities are unchanged.
  if (newHistoryRecords.length === 0) {
    return {
      updatedCount: 0,
      history: [],
    };
  }

  try {
    // Save the updated dresses and their movement history.
    writeStorage(DRESSES_KEY, updatedDresses);

    writeStorage(STOCK_HISTORY_KEY, [...newHistoryRecords, ...previousHistory]);
  } catch (error) {
    // Restore both previous collections if either save operation fails.
    try {
      writeStorage(DRESSES_KEY, previousDresses);
      writeStorage(STOCK_HISTORY_KEY, previousHistory);
    } catch (rollbackError) {
      console.error("Bulk inventory rollback failed:", rollbackError);
    }

    throw error;
  }

  // Notify other application components once after successful saving.
  notifyInventoryUpdated();

  return {
    updatedCount: newHistoryRecords.length,
    history: newHistoryRecords,
  };
}
