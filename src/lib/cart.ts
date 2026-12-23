// The cart is a list of product ids kept in the visitor's own browser. It is never sent anywhere.
const KEY = 'white-matter-cart';
const CHANGED = 'cart-change';

export function readCart(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : [];
  } catch {
    // Storage is blocked or the saved text is damaged: treat it as an empty cart.
    return [];
  }
}

/** Returns false if the browser refused to save, as some do when storage is blocked. */
function save(ids: string[]): boolean {
  try {
    if (ids.length) localStorage.setItem(KEY, JSON.stringify(ids));
    else localStorage.removeItem(KEY);
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(CHANGED));
  return true;
}

export const addToCart = (id: string) => save([...new Set([...readCart(), id])]);
export const removeFromCart = (id: string) => save(readCart().filter((other) => other !== id));

/** Runs now, and again whenever the cart changes in this tab or another one. */
export function onCartChange(callback: (ids: string[]) => void) {
  const run = () => callback(readCart());
  window.addEventListener(CHANGED, run);
  window.addEventListener('storage', run);
  // The Back button can bring back a page exactly as it was left.
  window.addEventListener('pageshow', run);
  run();
}
