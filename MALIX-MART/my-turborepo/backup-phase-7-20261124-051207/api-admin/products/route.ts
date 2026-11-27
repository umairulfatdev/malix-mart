import { NextResponse } from 'next/server';
import { PrismaClient } from '../../../src/generated/prisma'; // <-- Naya Path

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const product = await prisma.product.create({
      data: {
        name: body.name,
        price: body.price,
        originalPrice: body.originalPrice,
        category: body.category,
        description: body.description,
        imageUrl: body.imageUrl,
        stock: body.stock,
      },
    });
    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.log("PRISMA ERROR:", error);
    return NextResponse.json({ error: error.message || 'Failed to add product' }, { status: 500 });
  }
}