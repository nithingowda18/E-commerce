'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { getOrCreateGuestId } from '@/lib/cart';

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  subtotal: number;
};

type Order = {
  id: string;
  createdAt: string;
  total: number;
  items: OrderItem[];
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [cancelling, setCancelling] = useState<string | null>(null);

  useEffect(() => {
    const guestId = getOrCreateGuestId();
    fetch(`/api/orders?guestId=${encodeURIComponent(guestId)}`)
      .then((r) => r.json())
      .then((data) => {
        setOrders(data.orders as Order[]);
      })
      .catch(() => {
        // Silently ignore errors for a cleaner UI
      });
  }, []);

  async function cancelOrder(orderId: string) {
    setCancelling(orderId);
    try {
      const r = await fetch(`/api/orders/${orderId}`, { method: 'DELETE' });
      const data = await r.json();
      if (r.ok) {
        setOrders((prev) => prev.filter((o) => o.id !== orderId));
      }
    } catch {
      // Silently ignore errors for a cleaner UI
    } finally {
      setCancelling(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-black accent-text mb-2 drop-shadow-lg">Order history</h1>
        <p className="text-cyan-100 text-lg">Orders are stored per browser (guest checkout).</p>
      </div>

      {orders.length === 0 ? (
        <div className="card p-10 text-center neon-border bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10">
          <div className="text-xl text-cyan-100">No orders yet.</div>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o.id} className="card neon-border bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-indigo-500/10">
              <div className="flex items-start justify-between gap-4 border-b border-cyan-400/20 p-6">
                <div>
                  <div className="text-sm text-cyan-100/90 mb-1">Order</div>
                  <div className="font-black text-2xl text-white drop-shadow-sm">{o.id}</div>
                  <div className="text-sm text-cyan-100/80 mt-1">
                    {new Date(o.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm text-cyan-100/90 mb-1">Total</div>
                    <div className="text-3xl font-black text-yellow-300 drop-shadow-md">₹{o.total.toFixed(2)}</div>
                  </div>
                  <button
                    onClick={() => cancelOrder(o.id)}
                    disabled={cancelling === o.id}
                    className="rounded-lg border border-red-400/40 bg-red-500/20 px-4 py-2 text-base font-medium text-red-200 hover:bg-red-500/30 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {cancelling === o.id ? 'Cancelling…' : 'Cancel Order'}
                  </button>
                </div>
              </div>
              <div className="divide-y divide-cyan-400/20">
                {o.items.map((it) => (
                  <div key={it.id} className="flex items-center gap-4 p-6">
                    <div className="flex-1">
                      <div className="font-semibold text-xl text-white drop-shadow-sm">{it.name}</div>
                      <div className="text-base text-cyan-100/90">
                        ₹{it.price.toFixed(2)} × {it.quantity}
                      </div>
                    </div>
                    <div className="w-40 text-right font-black text-2xl text-yellow-300 drop-shadow-md">
                      ₹{it.subtotal.toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
