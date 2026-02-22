import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: NextRequest,
  { params }: { params: { orderId: string } }
) {
  try {
    const orderId = params.orderId;

    // Delete the order and its items in a transaction
    await prisma.$transaction(async (tx) => {
      // Delete order items first
      await tx.orderItem.deleteMany({
        where: { orderId }
      });

      // Delete the order
      await tx.order.delete({
        where: { id: orderId }
      });
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to cancel order:', error);
    return NextResponse.json(
      { message: 'Failed to cancel order' },
      { status: 500 }
    );
  }
}
