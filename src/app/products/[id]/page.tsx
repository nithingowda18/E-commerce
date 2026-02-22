import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import AddToCart from './ui/AddToCart';

export default async function ProductDetailsPage({
  params
}: {
  params: { id: string };
}) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div className="fade-in">
        <div className="text-sm text-pink-100 mb-2">
          <a href="/" className="hover:text-pink-300 transition-colors inline-flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            Products
          </a>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </div>
        <h1 className="text-5xl font-black accent-text drop-shadow-lg">{product.name}</h1>
      </div>

      <div className="card p-8 slide-up neon-border bg-white/10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-6 flex-1">
            <div className="text-xl text-pink-50 leading-relaxed drop-shadow-sm">{product.description}</div>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-pink-500/30 px-4 py-2 text-base font-semibold text-pink-100 border border-pink-400/40 shadow-lg">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
                In stock: {product.inventory}
              </span>
            </div>
          </div>
          <div className="sm:w-96 sm:pl-8">
            <div className="text-right mb-8">
              <div className="text-4xl font-black text-pink-300 drop-shadow-lg">₹{product.price.toFixed(2)}</div>
            </div>
            <div className="pulse-once">
              <AddToCart
                product={{
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  inventory: product.inventory
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
