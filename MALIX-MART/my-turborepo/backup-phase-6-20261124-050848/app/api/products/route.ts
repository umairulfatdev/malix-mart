import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');

    let products;
    if (category) {
      products = await prisma.product.findMany({
        where: { category: { equals: category, mode: 'insensitive' } },
      });
    } else {
      products = await prisma.product.findMany();
    }
    return NextResponse.json(products || []);
  } catch (error: any) {
    console.error("PRODUCTS API ERROR:", error);
    return NextResponse.json([], { status: 200 });
  }
}