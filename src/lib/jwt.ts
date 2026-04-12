// lib/jwt.ts
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;

export function signToken(payload: { id: string; email: string; role: string }) {
  return jwt.sign(payload, SECRET, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  return jwt.verify(token, SECRET) as {
    id: string;
    email: string;
    role: string;
  };
}

import { NextRequest } from "next/server";

export function getTokenFromRequest(req: NextRequest): string | null {
  // من الـ Authorization Header
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.split(" ")[1];
  }
  // من الـ Cookie كـ fallback
  return req.cookies.get("token")?.value ?? null;
}