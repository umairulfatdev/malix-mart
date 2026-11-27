export const dynamic = "force-dynamic";
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: Request) {
  try {
    const { userId, name, email, phone } = await req.json();

    // Check if email is used by another user
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser && existingUser.id !== userId) {
      return NextResponse.json({ error: 'Email is already in use by another account.' }, { status: 400 });
    }

    // Update User
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { name, email, phone },
    });

    return NextResponse.json({ message: 'Profile updated', user: updatedUser }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update profile' }, { status: 500 });
  }
}