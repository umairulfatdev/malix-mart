import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const userId = new URL(request.url).searchParams.get("userId");
    if (!userId) return NextResponse.json({ error: "userId is required" }, { status: 400 });
    const seller = await prisma.seller.findUnique({ where: { userId }, include: { products: { orderBy: { createdAt: "desc" } } } });
    if (!seller) return NextResponse.json({ error: "Seller profile not found." }, { status: 404 });
    return NextResponse.json({ products: seller.products });
  } catch (error) {
    console.error("SELLER PRODUCTS GET ERROR:", error);
    return NextResponse.json({ error: "Products load nahi ho sake." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const userId = typeof body.userId === "string" ? body.userId.trim() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const category = typeof body.category === "string" ? body.category.trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    const imageUrl = typeof body.imageUrl === "string" && body.imageUrl.trim() ? body.imageUrl.trim() : null;
    const price = Number(body.price); const stock = Number(body.stock);
    if (!userId || name.length < 2 || name.length > 120 || category.length < 2 || category.length > 60 || description.length > 3000 || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0 || stock > 100000) return NextResponse.json({ error: "Product details validate nahi ho sake." }, { status: 400 });
    if (imageUrl && (!/^https:\/\//i.test(imageUrl) || imageUrl.length > 2048)) return NextResponse.json({ error: "Image URL must be a valid HTTPS URL." }, { status: 400 });
    const seller = await prisma.seller.findUnique({ where: { userId }, include: { user: { select: { role: true } } } });
    if (!seller || seller.user.role !== "SELLER") return NextResponse.json({ error: "Seller profile required." }, { status: 403 });
    if (!seller.isApproved) return NextResponse.json({ error: "Seller account admin approval ka wait kar raha hai." }, { status: 403 });
    const product = await prisma.product.create({ data: { sellerId: seller.id, name, category, description: description || null, price, stock, imageUrl, isApproved: false } });
    return NextResponse.json({ product, message: "Product admin review ke liye submit ho gaya." }, { status: 201 });
  } catch (error) {
    console.error("SELLER PRODUCT POST ERROR:", error);
    return NextResponse.json({ error: "Product submit nahi ho saka." }, { status: 500 });
  }
}
