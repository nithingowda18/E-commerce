import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const QuerySchema = z.object({
  guestId: z.string().min(1)
});

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const guestId = url.searchParams.get('guestId') ?? '';
    const query = QuerySchema.parse({ guestId });

    const orders = await prisma.order.findMany({
      where: { guestId: query.guestId },
      orderBy: { createdAt: 'desc' },
      include: { items: { orderBy: { id: 'asc' } } }
    });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (e) {
    const message = e instanceof Error ? e.message : 'Failed to load orders';
    return NextResponse.json({ message }, { status: 400 });
  }
}
