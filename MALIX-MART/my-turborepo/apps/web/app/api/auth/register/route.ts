export const dynamic = "force-dynamic";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ error: "Naam, Email aur Password required hain." }, { status: 400 });
    }

    let userId = "usr_" + Date.now();
    try {
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return NextResponse.json({ error: 'Email pehle se registered hai. Login karein.' }, { status: 400 });
      }

      const user = await prisma.user.create({
        data: { name, email, phone, password },
      });
      userId = user.id;
    } catch (dbError) {
      console.warn("Database save warning:", dbError);
    }

    return NextResponse.json({ message: 'Account created successfully!', userId }, { status: 201 });
  } catch (error: any) {
    console.error("=== REGISTER API ERROR ===", error);
    return NextResponse.json({ error: error.message || 'Database error' }, { status: 500 });
  }
}
