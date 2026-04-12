// app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken, getTokenFromRequest } from "@/lib/jwt";

// GET /api/products
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json({ error: "حصل خطأ في السيرفر", details: String(error) }, { status: 500 });
  }
}

// POST /api/products — Admin only
export async function POST(req: NextRequest) {
  try {
    const token = getTokenFromRequest(req);
    if (!token) {
      return NextResponse.json({ error: "مش مسجل دخول" }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (payload.role !== "ADMIN") {
      return NextResponse.json({ error: "مش مسموحلك" }, { status: 403 });
    }

    const { name, description, price, stock, image } = await req.json();

    if (!name || !price) {
      return NextResponse.json({ error: "الاسم والسعر مطلوبين" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: { name, description, price, stock, image },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json({ error: "حصل خطأ في السيرفر", details: String(error) }, { status: 500 });
  }
}