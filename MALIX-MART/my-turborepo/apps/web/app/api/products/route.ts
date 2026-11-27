export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const products = await prisma.product.findMany({
      where: { isApproved: true, ...(category ? { category: { equals: category, mode: "insensitive" } } : {}) },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("PRODUCTS API ERROR:", error);
    return NextResponse.json({ error: "Products load nahi ho sake." }, { status: 500 });
  }
}
