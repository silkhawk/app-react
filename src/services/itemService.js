import initialItems from "../data/items.json";

const STORAGE_KEY = "simulasi_data_master_items";
const DELAY_MS = 250; // simulasi latensi jaringan

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function loadStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        return JSON.parse(saved);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialItems));
    return initialItems;
}

function saveStorage(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// GET /items
export async function getItems() {
    await delay(DELAY_MS);
    return [...loadStorage()];
}

// POST /items
export async function createItem(payload) {
    await delay(DELAY_MS);
    const items = loadStorage();
    const nextId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const newItem = { id: nextId, ...payload };
    const updated = [...items, newItem];
    saveStorage(updated);
    return newItem;
}
export async function resetItemsToJson() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialItems));
  return [...initialItems];
}
// PUT /items/:id
export async function updateItem(id, payload) {
    await delay(DELAY_MS);
    const items = loadStorage();
    const updated = items.map((item) =>
        item.id === id ? { ...item, ...payload } : item
    );
    saveStorage(updated);
    return { id, ...payload };
}

// DELETE /items/:id
export async function deleteItem(id) {
    await delay(DELAY_MS);
    const items = loadStorage();
    const filtered = items.filter((item) => item.id !== id);
    saveStorage(filtered);
    return true;
}

// Reset kembali ke items.json
export async function resetItems() {
    await delay(DELAY_MS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialItems));
    return [...initialItems];
}