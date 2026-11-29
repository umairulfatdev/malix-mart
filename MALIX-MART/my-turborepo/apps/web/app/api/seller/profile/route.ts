export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  try {
    const userId = new URL(request.url).searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId is required" }, { status: 400 });
    const seller = await prisma.seller.findUnique({ where: { userId }, include: { products: { orderBy: { createdAt: "desc" }, select: { id: true, name: true, price: true, stock: true, isApproved: true } } } });
    return NextResponse.json({ seller });
  } catch (error) {
    console.error("SELLER PROFILE GET ERROR:", error);
    return NextResponse.json({ error: "Seller profile load nahi ho saka." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userId = typeof body.userId === "string" ? body.userId.trim() : "";
    const storeName = typeof body.storeName === "string" ? body.storeName.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    if (!userId || storeName.length < 2 || storeName.length > 80 || description.length > 500) return NextResponse.json({ error: "Valid userId, store name aur description provide karein." }, { status: 400 });
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { id: true, role: true } });
    if (!user) return NextResponse.json({ error: "Account not found. Please sign in again." }, { status: 404 });
    if (user.role === "ADMIN") return NextResponse.json({ error: "Admin account seller profile create nahi kar sakta." }, { status: 403 });
    const seller = await prisma.$transaction(async (tx: any) => {
      const profile = await tx.seller.upsert({ where: { userId }, create: { userId, storeName, description: description || null, isApproved: false }, update: { storeName, description: description || null } });
      await tx.user.update({ where: { id: userId }, data: { role: "SELLER" } });
      return tx.seller.findUnique({ where: { id: profile.id }, include: { products: { select: { id: true, name: true, price: true, stock: true, isApproved: true } } } });
    });
    return NextResponse.json({ seller }, { status: 201 });
  } catch (error) {
    console.error("SELLER PROFILE POST ERROR:", error);
    return NextResponse.json({ error: "Seller profile save nahi ho saka." }, { status: 500 });
  }
}
