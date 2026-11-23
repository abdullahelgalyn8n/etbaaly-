import { NextRequest, NextResponse } from "next/server";
import { createOrder, inMemoryStore, getDb } from "@/lib/db";
import { verifyUserForOrder } from "@/lib/auth/userVerification";
import { verifySessionAuth } from "@/lib/auth/sessionGuard";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  // 1. Verify user session or admin credentials
  const auth = verifySessionAuth(request);
  if (!auth.authorized || !auth.payload) {
    return NextResponse.json(
      { success: false, error: "يجب تسجيل الدخول لعرض سجل الطلبات والمتابعة." },
      { status: 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const requestedUserId = searchParams.get("userId");
  const isAdmin = auth.payload.role === "admin";

  // Only admins may query all orders
  if (requestedUserId === "all" && !isAdmin) {
    return NextResponse.json(
      { success: false, error: "غير مصرح لك بعرض كافة طلبات العملاء." },
      { status: 403 }
    );
  }

  // Non-admins can only see their own orders
  const targetUserId = isAdmin && requestedUserId ? requestedUserId : auth.payload.userId;

  const { isLive, sql } = getDb();
  if (isLive && sql) {
    try {
      const rows =
        targetUserId === "all"
          ? await sql`SELECT * FROM orders ORDER BY created_at DESC`
          : await sql`SELECT * FROM orders WHERE user_id = ${targetUserId} ORDER BY created_at DESC`;
      return NextResponse.json({ success: true, orders: rows });
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  }

  // Fallback
  const userOrders = inMemoryStore.orders.filter(
    (o) => o.user_id === targetUserId || targetUserId === "all"
  );
  return NextResponse.json({ success: true, orders: userOrders });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // 1. Enforce authenticated and verified user
    const authCheck = await verifyUserForOrder(body.user_id);
    if (!authCheck.valid || !authCheck.user) {
      return NextResponse.json(
        { 
          success: false, 
          error: authCheck.error || "يجب تسجيل الدخول وإنشاء حساب مكتمل البيانات (الاسم، رقم الهاتف للتواصل، واسم المستخدم) لإتمام الطلب." 
        },
        { status: 401 }
      );
    }

    if (!body.product_name) {
      return NextResponse.json(
        { error: "يرجى تحديد تفاصيل ومواصفات المنتج المطلوب." },
        { status: 400 }
      );
    }

    // Attach verified user information to the order
    const orderPayload = {
      ...body,
      user_id: authCheck.user.id,
      customer_name: body.customer_name?.trim() || authCheck.user.full_name,
      customer_phone: body.customer_phone?.trim() || authCheck.user.phone,
      customer_email: body.customer_email?.trim() || authCheck.user.email,
    };

    const created = await createOrder(orderPayload);

    return NextResponse.json({
      success: true,
      message: "تم إنشاء أمر الشغل بنجاح وحجز رقم التتبع الفوري.",
      order: created,
    });
  } catch (error: any) {
    console.error("Create order error:", error);
    return NextResponse.json(
      { error: "تعذر تسجيل الطلب، يرجى المحاولة مرة أخرى." },
      { status: 500 }
    );
  }
}
