import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';

    if (!query) return NextResponse.json([]);

    // Database se products search karein taake suggestion mil sake
    const products = await prisma.product.findMany({
      where: {
        name: { contains: query, mode: 'insensitive' },
      },
      take: 5, // Sirf top 5 suggestions
      select: {
        id: true,
        name: true,
        imageUrl: true,
        category: true
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch suggestions' }, { status: 500 });
  }
}