// app/api/auth/register/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { signToken } from "@/lib/jwt";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();

    // Validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "كل الحقول مطلوبة" },
        { status: 400 }
      );
    }

    // Check existing user
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "الإيميل ده موجود بالفعل" },
        { status: 409 }
      );
    }

    // Hash password
    const hashed = await bcrypt.hash(password, 12);

    // Create user
    const user = await prisma.user.create({
      data: { name, email, password: hashed },
    });

    // Sign token
    const token = signToken({ id: user.id, email: user.email, role: user.role });

    const res = NextResponse.json(
      { message: "تم التسجيل بنجاح", user: { id: user.id, name: user.name, email: user.email } },
      { status: 201 }
    );

    // Set cookie
    res.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    });

    return res;
  } catch (error) {
      console.error("REGISTER ERROR:", error); // ← ضيف السطر ده
    return NextResponse.json({ error: "حصل خطأ في السيرفر" }, { status: 500 });
  }
}