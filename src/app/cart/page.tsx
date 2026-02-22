'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  cartTotal,
  clearCart,
  getCart,
  getOrCreateGuestId,
  removeFromCart,
  updateQuantity,
  type CartItem
} from '@/lib/cart';
import Link from 'next/link';

type CheckoutResult =
  | { ok: true; orderId: string }
  | { ok: false; message: string };

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [guestId, setGuestId] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting'>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setGuestId(getOrCreateGuestId());
    setItems(getCart());
    const sync = () => setItems(getCart());
    window.addEventListener('cart:updated', sync);
    return () => window.removeEventListener('cart:updated', sync);
  }, []);

  const total = useMemo(() => cartTotal(items), [items]);

  async function checkout() {
    if (!guestId) return;

    setStatus('submitting');
    setError(null);

    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          guestId,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity
          }))
        })
      });
      const data = await r.json();

      if (!r.ok) {
        throw new Error(data?.message ?? 'Checkout failed');
      }

      clearCart();
      setItems([]);
      window.location.href = `/orders?new=${encodeURIComponent(data.orderId)}`;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Checkout failed');
      setStatus('idle');
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-black accent-text mb-2 drop-shadow-lg">Cart</h1>
        <p className="text-cyan-100 text-lg">Review items and place your order.</p>
      </div>

      {items.length === 0 ? (
        <div className="card p-10 text-center neon-border bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10">
          <div className="text-xl text-cyan-100 mb-4">Your cart is empty.</div>
          <Link href="/" className="btn-primary inline-block text-lg px-8 py-3">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="card neon-border bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10">
            <div className="divide-y divide-cyan-400/20">
              {items.map((i) => (
                <div key={i.productId} className="flex items-center gap-4 p-6">
                  <div className="flex-1">
                    <div className="font-semibold text-xl text-white drop-shadow-sm">{i.name}</div>
                    <div className="text-base text-cyan-100/90 mt-1">₹{i.price.toFixed(2)}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="number"
                      min={0}
                      value={i.quantity}
                      onChange={(e) => updateQuantity(i.productId, Number(e.target.value))}
                      className="w-28 rounded-lg border border-cyan-400/30 bg-gradient-to-r from-pink-500/10 to-purple-500/10 backdrop-blur-sm px-3 py-2 text-base text-white placeholder:text-cyan-200/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/60 focus:border-cyan-400/60 focus:from-pink-500/20 focus:to-purple-500/20 font-medium"
                    />
                    <button
                      onClick={() => removeFromCart(i.productId)}
                      className="rounded-lg border border-red-400/40 bg-red-500/20 px-4 py-2 text-base font-medium text-red-200 hover:bg-red-500/30 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="w-36 text-right font-black text-2xl text-yellow-300 drop-shadow-md">
                    ₹{(i.price * i.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8 neon-border bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-base text-cyan-100/90 mb-1">Total</div>
                <div className="text-4xl font-black accent-text drop-shadow-lg">₹{total.toFixed(2)}</div>
              </div>

              <div className="flex items-center gap-4">
                <button
                  onClick={() => clearCart()}
                  className="btn-secondary text-base px-6 py-3"
                  disabled={status === 'submitting'}
                >
                  Clear
                </button>
                <button
                  onClick={checkout}
                  className="btn-primary text-base px-8 py-3"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Placing order…' : 'Mock checkout'}
                </button>
              </div>
            </div>
          </div>

          {error ? (
            <div className="rounded-lg border border-red-400/40 bg-red-500/20 p-4 text-base text-red-200 backdrop-blur-sm">
              {error}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
