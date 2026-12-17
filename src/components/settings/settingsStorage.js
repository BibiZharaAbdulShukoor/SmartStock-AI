// Saves and loads the Settings page data in the browser (localStorage, stored as JSON text)
const KEY = "smartstock_settings_v1";

// Merge saved data into the defaults, so new fields added later are never lost
function merge(defaults, saved) {
  const result = {};
  for (const key of Object.keys(defaults)) {
    const d = defaults[key];
    const s = saved ? saved[key] : undefined;
    if (d && typeof d === "object" && !Array.isArray(d)) result[key] = { ...d, ...(s && typeof s === "object" ? s : {}) };
    else result[key] = s !== undefined ? s : d;
  }
  return result;
}

export function loadSettings(defaults) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaults;
    return merge(defaults, JSON.parse(raw));
  } catch {
    return defaults;
  }
}

// Returns true if saved, false if the browser refused (for example storage is full)
export function saveSettings(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}
