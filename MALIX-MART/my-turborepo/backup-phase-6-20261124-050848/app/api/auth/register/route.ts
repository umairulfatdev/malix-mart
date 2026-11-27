import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, email, phone, password } = await req.json();
    
    // Check karein ke email pehle se to nahi hai
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'Email already registered. Please login.' }, { status: 400 });
    }

    // Naya user banayein
    const user = await prisma.user.create({
      data: { name, email, phone, password },
    });

    return NextResponse.json({ message: 'Account created successfully!', userId: user.id }, { status: 201 });
  } catch (error: any) {
    console.log("REGISTER ERROR:", error); // Terminal mein error dikhayega
    return NextResponse.json({ error: error.message || 'Registration failed' }, { status: 500 });
  }
}