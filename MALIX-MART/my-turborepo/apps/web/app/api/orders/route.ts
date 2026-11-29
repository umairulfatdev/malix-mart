export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const allowedPayments = new Set(["COD", "Card", "JazzCash", "EasyPaisa"]);

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId is required" }, { status: 400 });
    const orders = await prisma.order.findMany({
      where: { userId },
      include: { items: true },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error("ORDERS GET ERROR:", error);
    return NextResponse.json({ error: "Orders load nahi ho sake." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
    const customerPhone = typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const city = typeof body.city === "string" ? body.city.trim() : "";
    const paymentMethod = typeof body.paymentMethod === "string" ? body.paymentMethod : "";
    const userId = typeof body.userId === "string" && body.userId.trim() ? body.userId.trim() : null;
    const items = body.items;

    if (customerName.length < 2 || customerName.length > 100 || customerPhone.length < 7 || customerPhone.length > 20 || address.length < 8 || address.length > 500 || city.length < 2 || city.length > 80) {
      return NextResponse.json({ error: "Please provide valid delivery details." }, { status: 400 });
    }
    if (!allowedPayments.has(paymentMethod)) return NextResponse.json({ error: "Invalid payment method." }, { status: 400 });
    if (!Array.isArray(items) || items.length < 1 || items.length > 50) return NextResponse.json({ error: "Cart items are missing or invalid." }, { status: 400 });

    const quantities = new Map<string, number>();
    for (const item of items) {
      if (!item || typeof item.productId !== "string" || !item.productId.trim() || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99) {
        return NextResponse.json({ error: "One or more cart items are invalid." }, { status: 400 });
      }
      quantities.set(item.productId, (quantities.get(item.productId) || 0) + item.quantity);
    }

    const order = await prisma.$transaction(async (tx: any) => {
      if (userId) {
        const user = await tx.user.findUnique({ where: { id: userId }, select: { id: true } });
        if (!user) throw new Error("ACCOUNT_NOT_FOUND");
      }
      const products = await tx.product.findMany({ where: { id: { in: [...quantities.keys()] }, isApproved: true } });
      if (products.length !== quantities.size) throw new Error("PRODUCT_UNAVAILABLE");
      let totalAmount = 0;
      const orderItems = products.map((product: any) => {
        const quantity = quantities.get(product.id)!;
        if (!Number.isFinite(product.price) || product.price < 0) throw new Error("INVALID_PRODUCT_PRICE");
        if (product.stock < quantity) throw new Error(`OUT_OF_STOCK:${product.name}`);
        totalAmount += product.price * quantity;
        return { productId: product.id, name: product.name, price: product.price, quantity };
      });
      for (const product of products) {
        const quantity = quantities.get(product.id)!;
        const updated = await tx.product.updateMany({ where: { id: product.id, stock: { gte: quantity } }, data: { stock: { decrement: quantity } } });
        if (updated.count !== 1) throw new Error(`OUT_OF_STOCK:${product.name}`);
      }
      return tx.order.create({
        data: {
          userId, customerName, customerPhone, address, city, paymentMethod,
          totalAmount, status: "PENDING", items: { create: orderItems },
        },
        include: { items: true },
      });
    });
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "UNKNOWN";
    if (message === "ACCOUNT_NOT_FOUND") return NextResponse.json({ error: "Account not found. Please sign in again." }, { status: 400 });
    if (message === "PRODUCT_UNAVAILABLE") return NextResponse.json({ error: "A product is unavailable. Please refresh your cart." }, { status: 409 });
    if (message === "INVALID_PRODUCT_PRICE") return NextResponse.json({ error: "A product has an invalid price." }, { status: 409 });
    if (message.startsWith("OUT_OF_STOCK:")) return NextResponse.json({ error: `${message.slice(12)} is out of stock or has insufficient quantity.` }, { status: 409 });
    console.error("ORDER CREATE ERROR:", error);
    return NextResponse.json({ error: "Order place nahi ho saka. Database aur server logs check karein." }, { status: 500 });
  }
}
