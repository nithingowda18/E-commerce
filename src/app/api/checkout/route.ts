import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CartItem } from '@/lib/cart';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { guestId, items } = body;

    if (!guestId || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: 'Invalid request: guestId and items are required' },
        { status: 400 }
      );
    }

    // Validate cart items
    for (const item of items) {
      if (!item.productId || !item.quantity || item.quantity <= 0) {
        return NextResponse.json(
          { message: 'Invalid cart item data' },
          { status: 400 }
        );
      }
    }

    const result = await prisma.$transaction(async (tx) => {
      // Fetch all products in the cart
      const productIds = items.map((i) => i.productId);
      const products = await tx.product.findMany({
        where: { id: { in: productIds } }
      });

      if (products.length !== items.length) {
        throw new Error('Some products in cart are no longer available');
      }

      // Check inventory and calculate totals
      let total = 0;
      const orderItems: {
        productId: string;
        name: string;
        price: number;
        quantity: number;
        subtotal: number;
      }[] = [];

      for (const item of items) {
        const product = products.find((p) => p.id === item.productId);
        if (!product) {
          throw new Error(`Product ${item.productId} not found`);
        }

        if (product.inventory < item.quantity) {
          throw new Error(`Insufficient inventory for ${product.name}`);
        }

        const subtotal = product.price * item.quantity;
        total += subtotal;

        orderItems.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          subtotal
        });

        // Update inventory
        await tx.product.update({
          where: { id: product.id },
          data: { inventory: product.inventory - item.quantity }
        });
      }

      // Create order
      const order = await tx.order.create({
        data: {
          guestId,
          total,
          items: {
            create: orderItems
          }
        },
        include: {
          items: true
        }
      });

      return order;
    });

    return NextResponse.json({ orderId: result.id });
  } catch (error) {
    console.error('Checkout error:', error);
    const message = error instanceof Error ? error.message : 'Checkout failed';
    return NextResponse.json({ message }, { status: 500 });
  }
}
