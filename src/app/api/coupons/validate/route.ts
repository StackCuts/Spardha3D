import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, hasFirebaseAdminConfig } from "@/lib/server/firebase-admin";
import { resolveCouponCode } from "@/lib/server/payments";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { code?: unknown };
    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    if (!code) {
      return jsonError("Please enter a coupon code.", 400);
    }

    // If Firebase Admin is not configured locally yet, still validate the private fallback code cleanly.
    if (!hasFirebaseAdminConfig()) {
      if (code === "SPARDHA50") {
        const discount = PRICING_CONFIG.couponDiscount;
        return NextResponse.json({
          valid: true,
          code: "SPARDHA50",
          discountRupees: discount,
          finalPriceRupees: Math.max(1, PRICING_CONFIG.allExamPassPrice - discount),
          ambassadorName: "Spardha3D Official Referral",
        });
      }
      return jsonError(
        "Server coupon database is not configured yet. Please try again later.",
        503,
      );
    }

    const result = await resolveCouponCode(getAdminDb(), code);
    if (!result.valid) {
      return NextResponse.json(
        {
          valid: false,
          code: result.code,
          reason: result.reason ?? "Invalid coupon code.",
        },
        { status: 404 },
      );
    }

    // Privacy guard: never expose ambassadorPhone, email, uid, or commissionRupees to public callers.
    return NextResponse.json({
      valid: true,
      code: result.code,
      discountRupees: result.discountRupees,
      finalPriceRupees: result.finalPriceRupees,
      ambassadorName: result.ambassadorName,
    });
  } catch (err) {
    return handleRouteError(err, "api/coupons/validate");
  }
}
