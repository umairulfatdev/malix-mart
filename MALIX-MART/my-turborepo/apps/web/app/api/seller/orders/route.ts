export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
const allowedStatuses = new Set(["PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]);

async function getSeller(userId: string) {
  return prisma.seller.findUnique({ where: { userId }, select: { id: true, isApproved: true, storeName: true } });
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId is required." }, { status: 400 });
    const seller = await getSeller(userId);
    if (!seller) return NextResponse.json({ error: "Seller profile not found." }, { status: 404 });

    const orders = await prisma.order.findMany({
      where: { items: { some: { product: { sellerId: seller.id } } } },
      include: { items: { include: { product: { select: { sellerId: true, imageUrl: true, category: true } } } } },
      orderBy: { createdAt: "desc" },
    });

    const sellerOrders = orders.map((order: any) => {
      const items = order.items.filter((item: any) => item.product.sellerId === seller.id).map(({ product, ...item }: any) => ({ ...item, imageUrl: product.imageUrl, category: product.category }));
      const sellerSubtotal = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);
      return {
        id: order.id, customerName: order.customerName, customerPhone: order.customerPhone,
        address: order.address, city: order.city, paymentMethod: order.paymentMethod,
        status: order.status, createdAt: order.createdAt, items, sellerSubtotal,
      };
    });
    return NextResponse.json({ seller: { storeName: seller.storeName, isApproved: seller.isApproved }, orders: sellerOrders });
  } catch (error) {
    console.error("SELLER ORDERS GET ERROR:", error);
    return NextResponse.json({ error: "Seller orders load nahi ho sake." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const userId = typeof body.userId === "string" ? body.userId : "";
    const orderId = typeof body.orderId === "string" ? body.orderId : "";
    const status = typeof body.status === "string" ? body.status : "";
    if (!userId || !orderId || !allowedStatuses.has(status)) {
      return NextResponse.json({ error: "Valid userId, orderId and status required." }, { status: 400 });
    }
    const seller = await getSeller(userId);
    if (!seller) return NextResponse.json({ error: "Seller profile not found." }, { status: 404 });
    const order = await prisma.order.findFirst({
      where: { id: orderId, items: { some: { product: { sellerId: seller.id } } } },
      select: { id: true },
    });
    if (!order) return NextResponse.json({ error: "Order not found for this seller." }, { status: 404 });
    const updated = await prisma.order.update({ where: { id: orderId }, data: { status }, select: { id: true, status: true } });
    return NextResponse.json(updated);
  } catch (error) {
    console.error("SELLER ORDER UPDATE ERROR:", error);
    return NextResponse.json({ error: "Order status update nahi ho saka." }, { status: 500 });
  }
}
