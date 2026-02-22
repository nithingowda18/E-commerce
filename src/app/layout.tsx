'use client';

import './globals.css';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getCart } from '@/lib/cart';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'electronics', label: 'Electronics' },
  { key: 'home', label: 'Home Essentials' },
  { key: 'fruits', label: 'Fruits' },
  { key: 'sports', label: 'Sports' },
  { key: 'fashion', label: 'Fashion & Accessories' },
  { key: 'books', label: 'Books & Stationery' }
];

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [cartCount, setCartCount] = useState(0);
  const [categoryOpen, setCategoryOpen] = useState(false);

  useEffect(() => {
    const updateCount = () => setCartCount(getCart().reduce((s, i) => s + i.quantity, 0));
    updateCount();
    window.addEventListener('cart:updated', updateCount);
    return () => window.removeEventListener('cart:updated', updateCount);
  }, []);

  useEffect(() => {
    if (!categoryOpen) return;
    const handleClick = () => setCategoryOpen(false);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [categoryOpen]);

  return (
    <html lang="en">
      <body>
        <div className="min-h-dvh">
          <header className="header sticky top-0 z-10">
            <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
              <Link href="/" className="text-3xl font-black tracking-tight flex items-center gap-3 bounce glow-hover">
                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>
                <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent drop-shadow-lg">
                  Simple Store
                </span>
              </Link>
              <nav className="flex items-center gap-5 text-sm font-medium">
                <div className="relative">
                  <button
                    onClick={() => setCategoryOpen(!categoryOpen)}
                    className="text-cyan-100 hover:text-yellow-300 transition-colors flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    Categories
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                  {categoryOpen && (
                    <div className="absolute top-full left-0 mt-1 w-48 rounded-lg border border-cyan-400/40 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-indigo-500/20 backdrop-blur-md shadow-xl z-50">
                      {categories.map((cat) => (
                        <Link
                          key={cat.key}
                          href={`/?category=${cat.key}`}
                          className="block px-4 py-2 text-sm text-cyan-100 hover:bg-white/10 hover:text-yellow-300 transition-colors first:rounded-t-lg last:rounded-b-lg"
                          onClick={() => setCategoryOpen(false)}
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
                <Link href="/cart" className="text-cyan-100 hover:text-yellow-300 transition-colors flex items-center gap-1 relative">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                  Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 text-xs font-bold text-white glow">
                      {cartCount}
                    </span>
                  )}
                </Link>
                <Link href="/orders" className="text-cyan-100 hover:text-yellow-300 transition-colors flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                  Orders
                </Link>
              </nav>
            </div>
          </header>
          <main className="mx-auto max-w-5xl px-4 py-6">{children}</main>
        </div>
      </body>
    </html>
  );
}
