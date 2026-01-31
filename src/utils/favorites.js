// ...existing code...
export const FAVORITES_KEY = 'favorites_v1';

export function getFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch {
    return [];
  }
}

function normalizeId(itemOrId) {
  if (itemOrId == null) return undefined;
  if (typeof itemOrId === 'string' || typeof itemOrId === 'number') return String(itemOrId);
  if (typeof itemOrId === 'object') return String(itemOrId.id ?? itemOrId.url ?? itemOrId.title ?? '');
  return undefined;
}

export function isFavorite(itemOrId) {
  const id = normalizeId(itemOrId);
  if (!id) return false;
  const favs = getFavorites();
  return favs.some(f => {
    if (f == null) return false;
    if (typeof f === 'string' || typeof f === 'number') return String(f) === id;
    if (typeof f === 'object') return String(f.id ?? f.url ?? f.title ?? '') === id;
    return false;
  });
}

// javascript
export function toggleFavorite(itemOrId) {
  const id = normalizeId(itemOrId);
  if (!id) return getFavorites();
  const favs = getFavorites();
  const existsIndex = favs.findIndex(f => {
    if (f == null) return false;
    if (typeof f === 'string' || typeof f === 'number') return String(f) === id;
    if (typeof f === 'object') return String(f.id ?? f.url ?? f.title ?? '') === id;
    return false;
  });

  if (existsIndex !== -1) {
    const next = favs.filter((_, i) => i !== existsIndex);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    // notify same-window listeners
    //eslint-disable-next-line
    try { window.dispatchEvent(new Event('favorites_updated')); } catch (e) {}
    return next;
  } else {
    const site = (typeof itemOrId === 'object' && itemOrId) ? itemOrId : id;
    const next = [...favs, site];
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    // notify same-window listeners
     //eslint-disable-next-line
    try { window.dispatchEvent(new Event('favorites_updated')); } catch (e) {}
    return next;
  }
}

export function setFavorites(list) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
   //eslint-disable-next-line
  try { window.dispatchEvent(new Event('favorites_updated')); } catch (e) {}
}
// ...existing code...