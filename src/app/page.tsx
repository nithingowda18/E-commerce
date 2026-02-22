import Link from 'next/link';
import { prisma } from '@/lib/prisma';

const categoryMap: Record<string, string[]> = {
  electronics: [
    'Wireless Ergonomic Mouse',
    'RGB Mechanical Keyboard',
    'GaN USB-C Charger 65W',
    'Premium Over‑Ear Headphones',
    'Aluminium Laptop Stand',
    'Smart Hydration Tracker Bottle'
  ],
  home: [
    'Ceramic Plant Pot Set',
    'Bamboo Cutting Board',
    'Stainless Steel Water Kettle',
    'Aromatherapy Diffuser',
    'Microfiber Bed Sheet Set'
  ],
  fruits: [
    'Fresh Apples (1kg)',
    'Organic Bananas (1kg)',
    'Juicy Oranges (1kg)',
    'Sweet Mangoes (1kg)',
    'Fresh Strawberries (250g)'
  ],
  sports: [
    'Yoga Mat Non‑Slip',
    'Resistance Bands Set',
    'Foam Roller',
    'Running Shoes',
    'Dumbbells Set (2kg–10kg)'
  ],
  fashion: [
    'Classic Cotton T‑Shirt',
    'Denim Jeans Slim Fit',
    'Canvas Backpack',
    'Minimalist Watch',
    'Polarized Sunglasses'
  ],
  books: [
    'Lined Notebook Set',
    'Gel Pen Pack (12 pcs)',
    '2025 Daily Planner',
    'Desk Organizer Caddy',
    'Sticky Notes Cube'
  ]
};

const categoryLabels: Record<string, string> = {
  all: 'All',
  electronics: 'Electronics',
  home: 'Home Essentials',
  fruits: 'Fruits',
  sports: 'Sports',
  fashion: 'Fashion & Accessories',
  books: 'Books & Stationery'
};

export default async function ProductsPage({
  searchParams
}: {
  searchParams: { category?: string };
}) {
  const category = searchParams.category ?? 'all';
  const allProducts = await prisma.product.findMany({ orderBy: { name: 'asc' } });

  const products =
    category === 'all'
      ? allProducts
      : allProducts.filter((p) => categoryMap[category]?.includes(p.name));

  return (
    <div className="space-y-6">
      <div className="text-center fade-in">
        <h1 className="text-4xl font-bold accent-text mb-2">Products</h1>
        <p className="text-pink-200">
          {categoryLabels[category]} · {products.length} items
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p: { id: string; name: string; description: string; price: number; inventory: number; imageUrl?: string | null }, idx) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className={`card p-6 block group slide-up relative z-0 neon-border bg-white/10`}
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="absolute top-3 right-3 text-pink-400 opacity-20 group-hover:opacity-30 transition-opacity">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="font-semibold text-xl text-white group-hover:text-pink-300 transition-colors drop-shadow-sm">
                  {p.name}
                </div>
                <div className="text-base text-pink-100 mt-2 drop-shadow-sm">{p.description}</div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-pink-300 drop-shadow-md">₹{p.price.toFixed(2)}</div>
                <div className="text-sm text-pink-100/90 mt-1">
                  In stock: <span className="font-semibold text-green-400">{p.inventory}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm text-pink-300 font-medium uppercase tracking-wide drop-shadow-sm">View details</span>
              <svg className="w-5 h-5 text-pink-300 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
