export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma, requireAdmin } from "../_utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const auth = await requireAdmin(searchParams.get("userId"));
    if (auth.error) return auth.error;
    const sellers = await prisma.seller.findMany({
      include: { user: { select: { id: true, name: true, email: true, phone: true, createdAt: true } }, _count: { select: { products: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(sellers);
  } catch (error) {
    console.error("ADMIN SELLERS GET ERROR:", error);
    return NextResponse.json({ error: "Seller list load nahi ho saki." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const auth = await requireAdmin(typeof body.userId === "string" ? body.userId : null);
    if (auth.error) return auth.error;
    if (typeof body.sellerId !== "string" || typeof body.isApproved !== "boolean") return NextResponse.json({ error: "sellerId aur isApproved required hain." }, { status: 400 });
    const seller = await prisma.seller.update({ where: { id: body.sellerId }, data: { isApproved: body.isApproved }, select: { id: true, isApproved: true, storeName: true } });
    return NextResponse.json(seller);
  } catch (error) {
    console.error("ADMIN SELLER UPDATE ERROR:", error);
    return NextResponse.json({ error: "Seller status update nahi hua." }, { status: 500 });
  }
}
