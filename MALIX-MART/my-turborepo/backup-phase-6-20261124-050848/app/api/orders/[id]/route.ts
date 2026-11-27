import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const order = await prisma.order.update({
      where: { id: params.id },
      data: { status: body.status },
    });
    return NextResponse.json(order);
  } catch (error) {
    console.log("UPDATE STATUS ERROR:", error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}