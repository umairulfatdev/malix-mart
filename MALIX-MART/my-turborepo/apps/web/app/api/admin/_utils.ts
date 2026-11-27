import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export { prisma };

export async function requireAdmin(userId: string | null) {
  if (!userId) return { error: NextResponse.json({ error: "Admin userId required." }, { status: 401 }) };
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, role: true, name: true, email: true, isActive: true },
  });
  if (!user || user.role !== "ADMIN" || !user.isActive) {
    return { error: NextResponse.json({ error: "Active admin access required." }, { status: 403 }) };
  }
  return { user };
}
