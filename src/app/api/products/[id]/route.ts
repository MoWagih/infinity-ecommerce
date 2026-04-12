// app/api/products/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken, getTokenFromRequest } from "@/lib/jwt";

// GET /api/products/:id
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json({ error: "المنتج مش موجود" }, { status: 404 });
    }

    return NextResponse.json(product);
  } catch (error) {
    console.error("GET /api/products/:id error:", error);
    return NextResponse.json({ error: "حصل خطأ في السيرفر", details: String(error) }, { status: 500 });
  }
}

// PUT /api/products/:id — Admin only
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getTokenFromRequest(req);
    if (!token) return NextResponse.json({ error: "مش مسجل دخول" }, { status: 401 });

    const payload = verifyToken(token);
    if (payload.role !== "ADMIN") return NextResponse.json({ error: "مش مسموحلك" }, { status: 403 });

    const { name, description, price, stock, image } = await req.json();

    const product = await prisma.product.update({
      where: { id },
      data: { name, description, price, stock, image },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("PUT /api/products/:id error:", error);
    return NextResponse.json({ error: "حصل خطأ في السيرفر", details: String(error) }, { status: 500 });
  }
}

// DELETE /api/products/:id — Admin only
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const token = getTokenFromRequest(req);
    if (!token) return NextResponse.json({ error: "مش مسجل دخول" }, { status: 401 });

    const payload = verifyToken(token);
    if (payload.role !== "ADMIN") return NextResponse.json({ error: "مش مسموحلك" }, { status: 403 });

    await prisma.product.delete({ where: { id } });

    return NextResponse.json({ message: "تم حذف المنتج" });
  } catch (error) {
    console.error("DELETE /api/products/:id error:", error);
    return NextResponse.json({ error: "حصل خطأ في السيرفر", details: String(error) }, { status: 500 });
  }
}