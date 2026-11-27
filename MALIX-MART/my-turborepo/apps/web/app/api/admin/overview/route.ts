export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma, requireAdmin } from "../_utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const auth = await requireAdmin(searchParams.get("userId"));
    if (auth.error) return auth.error;
    const [products, pendingProducts, sellers, pendingSellers, orders, users] = await Promise.all([
      prisma.product.count(), prisma.product.count({ where: { isApproved: false } }),
      prisma.seller.count(), prisma.seller.count({ where: { isApproved: false } }),
      prisma.order.count(), prisma.user.count(),
    ]);
    return NextResponse.json({ admin: auth.user, stats: { products, pendingProducts, sellers, pendingSellers, orders, users } });
  } catch (error) {
    console.error("ADMIN OVERVIEW ERROR:", error);
    return NextResponse.json({ error: "Admin overview load nahi ho saka." }, { status: 500 });
  }
}
