export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma, requireAdmin } from "../_utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const auth = await requireAdmin(searchParams.get("userId"));
    if (auth.error) return auth.error;
    const products = await prisma.product.findMany({
      include: { seller: { select: { id: true, storeName: true, isApproved: true, user: { select: { name: true, email: true } } } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("ADMIN PRODUCTS GET ERROR:", error);
    return NextResponse.json({ error: "Product list load nahi hui." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const auth = await requireAdmin(typeof body.userId === "string" ? body.userId : null);
    if (auth.error) return auth.error;
    if (typeof body.productId !== "string" || typeof body.isApproved !== "boolean") return NextResponse.json({ error: "productId aur isApproved required hain." }, { status: 400 });
    const product = await prisma.product.update({ where: { id: body.productId }, data: { isApproved: body.isApproved }, select: { id: true, name: true, isApproved: true } });
    return NextResponse.json(product);
  } catch (error) {
    console.error("ADMIN PRODUCT UPDATE ERROR:", error);
    return NextResponse.json({ error: "Product approval update nahi hua." }, { status: 500 });
  }
}
