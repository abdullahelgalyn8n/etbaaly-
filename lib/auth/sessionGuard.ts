import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const SESSION_SECRET =
  process.env.SESSION_AUTH_SECRET ||
  process.env.ADMIN_AUTH_SECRET ||
  process.env.ADMIN_API_KEY ||
  "etba3-central-session-auth-token-key-2026";

const ADMIN_SECRET =
  process.env.ADMIN_AUTH_SECRET ||
  process.env.ADMIN_API_KEY ||
  "etba3-central-admin-hmac-sha256-secret-key-2026";

export interface SessionTokenPayload {
  userId: string;
  email: string;
  role: "admin" | "client";
  fullName?: string;
  exp: number;
}

/**
 * Generate a cryptographically signed user session token
 */
export function generateSessionToken(user: {
  id: string;
  email: string;
  role?: string;
  full_name?: string;
}): string {
  const payload: SessionTokenPayload = {
    userId: user.id,
    email: user.email.toLowerCase(),
    role: user.role === "admin" ? "admin" : "client",
    fullName: user.full_name,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encodedPayload)
    .digest("base64url");

  return `${encodedPayload}.${signature}`;
}

/**
 * Verify a user session token's signature, format, and expiration
 */
export function verifySessionToken(token: string): {
  valid: boolean;
  payload?: SessionTokenPayload;
  error?: string;
} {
  if (!token || typeof token !== "string") {
    return { valid: false, error: "رمز الجلسة غير موجود." };
  }

  const parts = token.trim().split(".");
  if (parts.length !== 2) {
    return { valid: false, error: "صيغة رمز الجلسة غير صحيحة." };
  }

  const [encodedPayload, providedSignature] = parts;

  // Try checking with SESSION_SECRET first, fallback to ADMIN_SECRET if admin token
  const expectedSignatureSession = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(encodedPayload)
    .digest("base64url");

  const expectedSignatureAdmin = crypto
    .createHmac("sha256", ADMIN_SECRET)
    .update(encodedPayload)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSignature);
  const expectedSessionBuf = Buffer.from(expectedSignatureSession);
  const expectedAdminBuf = Buffer.from(expectedSignatureAdmin);

  const matchesSession =
    providedBuf.length === expectedSessionBuf.length &&
    crypto.timingSafeEqual(providedBuf, expectedSessionBuf);

  const matchesAdmin =
    providedBuf.length === expectedAdminBuf.length &&
    crypto.timingSafeEqual(providedBuf, expectedAdminBuf);

  if (!matchesSession && !matchesAdmin) {
    return { valid: false, error: "توقيع رمز الجلسة غير صالح أو تم التلاعب به." };
  }

  try {
    const payloadJson = Buffer.from(encodedPayload, "base64url").toString("utf-8");
    const payload: SessionTokenPayload = JSON.parse(payloadJson);

    if (!payload.userId || !payload.email) {
      return { valid: false, error: "بيانات رمز الجلسة غير مكتملة." };
    }

    if (payload.exp && Date.now() > payload.exp) {
      return { valid: false, error: "انتهت صلاحية جلسة تسجيل الدخول، يرجى إعادة تسجيل الدخول." };
    }

    return { valid: true, payload };
  } catch {
    return { valid: false, error: "تعذر فك تشفير بيانات الجلسة." };
  }
}

/**
 * Extract session token from request cookies or Authorization header
 */
export function extractSessionTokenFromRequest(req: Request | NextRequest): string | null {
  // 1. Authorization: Bearer <token>
  const authHeader = req.headers.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }

  // 2. Custom header
  const customHeader = req.headers.get("x-session-token");
  if (customHeader) {
    return customHeader.trim();
  }

  // 3. NextRequest cookies
  if ("cookies" in req && typeof (req as NextRequest).cookies?.get === "function") {
    const cookie =
      (req as NextRequest).cookies.get("etbaaly_session_token")?.value ||
      (req as NextRequest).cookies.get("etbaaly_admin_token")?.value;
    if (cookie) return cookie;
  }

  // 4. Standard Cookie header
  const cookieHeader = req.headers.get("cookie");
  if (cookieHeader) {
    const match =
      cookieHeader.match(/(?:^|;\s*)etbaaly_session_token=([^;]+)/) ||
      cookieHeader.match(/(?:^|;\s*)etbaaly_admin_token=([^;]+)/);
    if (match && match[1]) {
      return decodeURIComponent(match[1]);
    }
  }

  return null;
}

/**
 * Verify session auth from a Request or NextRequest
 */
export function verifySessionAuth(req: Request | NextRequest): {
  authorized: boolean;
  error?: string;
  payload?: SessionTokenPayload;
} {
  const token = extractSessionTokenFromRequest(req);
  if (!token) {
    return {
      authorized: false,
      error: "غير مصرح: يجب تسجيل الدخول للوصول إلى لوحة التحكم.",
    };
  }

  const result = verifySessionToken(token);
  if (!result.valid || !result.payload) {
    return {
      authorized: false,
      error: result.error || "جلسة تسجيل الدخول غير صالحة.",
    };
  }

  return {
    authorized: true,
    payload: result.payload,
  };
}

export { isTokenValidInMiddleware } from "./middlewareAuth";
