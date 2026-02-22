'use client';

import { useMemo, useState } from 'react';
import { addToCart } from '@/lib/cart';

export default function AddToCart({
  product
}: {
  product: { id: string; name: string; price: number; inventory: number };
}) {
  const [qty, setQty] = useState(1);

  const canAdd = useMemo(() => {
    return product.inventory > 0 && qty >= 1 && qty <= product.inventory;
  }, [product.inventory, qty]);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-3">
        <label className="text-base font-semibold text-pink-100" htmlFor="qty">
          Quantity
        </label>
        <input
          id="qty"
          type="number"
          min={1}
          max={product.inventory}
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          className="w-32 rounded-lg border border-pink-400/30 bg-white/15 backdrop-blur-sm px-4 py-3 text-base text-white placeholder:text-pink-200/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-pink-400/60 focus:border-pink-400/60 focus:bg-white/20 font-medium"
        />
      </div>
      <button
        disabled={!canAdd}
        onClick={() => addToCart(product, qty)}
        className="btn-primary text-base px-8 py-3"
      >
        Add to cart
      </button>
    </div>
  );
}
