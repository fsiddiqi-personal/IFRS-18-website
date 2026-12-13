// Saves which checklist tasks are ticked, in this browser only
// (the browser's "localStorage"). Nothing is sent anywhere.
// Clearing your browser data clears the ticks.

const STORAGE_KEY = "ifrs18-checklist-ticks";

// Code that wants to know when ticks change "listens" here.
const listeners = new Set<() => void>();

// Reads the saved ticks as text, e.g. '["map-categories","subtotals"]'.
export function readTicksText(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]"; // storage blocked (e.g. some private browsing modes)
  }
}

// Used while the page is first built on the server, where no ticks exist.
export function readTicksTextOnServer(): string {
  return "[]";
}

// Turns the saved text into a list of ticked task ids.
export function parseTicks(text: string): string[] {
  try {
    const value = JSON.parse(text);
    return Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function saveTicks(ids: string[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // If storage is blocked the ticks simply won't be remembered.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Also update if the ticks change in another tab.
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}
