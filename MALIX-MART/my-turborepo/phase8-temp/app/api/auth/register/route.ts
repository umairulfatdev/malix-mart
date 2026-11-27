import { NextResponse } from "next/server";
import { prisma } from "../../admin/_utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body.phone === "string" ? body.phone.trim() : null;
    const password = typeof body.password === "string" ? body.password : "";

    if (name.length < 2 || name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      return NextResponse.json({ error: "Valid name/email aur kam az kam 8-character password required hai." }, { status: 400 });
    }
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) return NextResponse.json({ error: "Email already registered. Please login." }, { status: 409 });

    const user = await prisma.user.create({
      data: { name, email, phone: phone || null, password, role: "CUSTOMER", isActive: true },
      select: { id: true, name: true, email: true, role: true },
    });
    return NextResponse.json({ message: "Account created successfully!", userId: user.id }, { status: 201 });
  } catch (error) {
    console.error("REGISTER ERROR:", error);
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
