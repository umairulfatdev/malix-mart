import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    const userId = new URL(req.url).searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId is required" }, { status: 400 });
    const items = await prisma.wishlist.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(items);
  } catch {
    return NextResponse.json({ error: "Failed to fetch wishlist" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.userId || !body.productId) {
      return NextResponse.json({ error: "userId and productId are required" }, { status: 400 });
    }
    const existing = await prisma.wishlist.findFirst({
      where: { userId: body.userId, productId: body.productId },
    });
    if (existing) return NextResponse.json(existing);
    const item = await prisma.wishlist.create({
      data: { userId: body.userId, productId: body.productId },
    });
    return NextResponse.json(item, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add wishlist item" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { userId, productId } = await req.json();
    if (!userId || !productId) {
      return NextResponse.json({ error: "userId and productId are required" }, { status: 400 });
    }
    await prisma.wishlist.deleteMany({ where: { userId, productId } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to remove wishlist item" }, { status: 500 });
  }
}
