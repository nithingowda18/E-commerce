export type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

const CART_KEY = 'simple_store_cart_v1';
const GUEST_KEY = 'simple_store_guest_v1';

export function getOrCreateGuestId(): string {
  if (typeof window === 'undefined') return 'server';
  const existing = window.localStorage.getItem(GUEST_KEY);
  if (existing) return existing;
  const guestId = crypto.randomUUID();
  window.localStorage.setItem(GUEST_KEY, guestId);
  return guestId;
}

export function getCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(CART_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export function setCart(items: CartItem[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event('cart:updated'));
}

export function addToCart(
  product: { id: string; name: string; price: number },
  quantity: number
) {
  const items = getCart();
  const idx = items.findIndex((i) => i.productId === product.id);
  if (idx >= 0) {
    items[idx] = {
      ...items[idx],
      quantity: items[idx].quantity + quantity
    };
  } else {
    items.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity
    });
  }
  setCart(items);
}

export function updateQuantity(productId: string, quantity: number) {
  const items = getCart();
  const next = items
    .map((i) => (i.productId === productId ? { ...i, quantity } : i))
    .filter((i) => i.quantity > 0);
  setCart(next);
}

export function removeFromCart(productId: string) {
  const items = getCart();
  const next = items.filter((i) => i.productId !== productId);
  setCart(next);
}

export function clearCart() {
  setCart([]);
}

export function cartTotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}
