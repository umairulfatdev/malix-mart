export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma, requireAdmin } from "../_utils";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const auth = await requireAdmin(searchParams.get("userId"));
    if (auth.error) return auth.error;

    const q = (searchParams.get("q") || "").trim();
    const role = searchParams.get("role") || "ALL";
    const status = searchParams.get("status") || "ALL";
    const users = await prisma.user.findMany({
      where: {
        ...(role !== "ALL" ? { role } : {}),
        ...(status === "ACTIVE" ? { isActive: true } : status === "DISABLED" ? { isActive: false } : {}),
        ...(q ? { OR: [
          { name: { contains: q, mode: "insensitive" } },
          { email: { contains: q, mode: "insensitive" } },
          { phone: { contains: q, mode: "insensitive" } },
        ] } : {}),
      },
      select: {
        id: true, name: true, email: true, phone: true, role: true,
        isActive: true, createdAt: true,
        _count: { select: { orders: true, reviews: true, wishlist: true } },
        sellerProfile: { select: { id: true, storeName: true, isApproved: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 250,
    });
    return NextResponse.json({ users, total: users.length, limit: 250 });
  } catch (error) {
    console.error("ADMIN USERS GET ERROR:", error);
    return NextResponse.json({ error: "User accounts load nahi ho sake." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const auth = await requireAdmin(typeof body.adminId === "string" ? body.adminId : null);
    if (auth.error) return auth.error;

    if (typeof body.userId !== "string" || typeof body.isActive !== "boolean") {
      return NextResponse.json({ error: "userId aur isActive required hain." }, { status: 400 });
    }
    if (body.userId === auth.user.id) {
      return NextResponse.json({ error: "Aap apna admin account yahan disable nahi kar sakte." }, { status: 400 });
    }

    const target = await prisma.user.findUnique({
      where: { id: body.userId },
      select: { id: true, role: true },
    });
    if (!target) return NextResponse.json({ error: "User account nahi mila." }, { status: 404 });
    if (target.role === "ADMIN") {
      return NextResponse.json({ error: "Admin accounts ko customer controls se change nahi kiya ja sakta." }, { status: 403 });
    }

    const updated = await prisma.user.update({
      where: { id: target.id },
      data: { isActive: body.isActive },
      select: { id: true, name: true, email: true, role: true, isActive: true },
    });
    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("ADMIN USERS PATCH ERROR:", error);
    return NextResponse.json({ error: "Account status update nahi ho saka." }, { status: 500 });
  }
}
