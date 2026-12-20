import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      code?: unknown;
      ambassadorName?: unknown;
      ambassadorPhone?: unknown;
      ambassadorEmail?: unknown;
      discountRupees?: unknown;
      commissionRupees?: unknown;
    };

    const code =
      typeof body.code === "string"
        ? body.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "")
        : "";
    if (code.length < 3 || code.length > 20) {
      return jsonError("Coupon code must be 3–20 alphanumeric characters.", 400);
    }

    const ambassadorNameInput =
      typeof body.ambassadorName === "string"
        ? body.ambassadorName.trim().slice(0, 80)
        : "";
    const ambassadorPhoneInput =
      typeof body.ambassadorPhone === "string"
        ? body.ambassadorPhone.trim().slice(0, 20)
        : "";
    const ambassadorEmailInput =
      typeof body.ambassadorEmail === "string"
        ? body.ambassadorEmail.trim().toLowerCase().slice(0, 254)
        : "";
    const discountRupees = Math.max(
      0,
      Math.min(
        PRICING_CONFIG.allExamPassPrice - 1,
        Math.round(Number(body.discountRupees ?? PRICING_CONFIG.couponDiscount)),
      ),
    );
    const commissionRupees = Math.max(
      0,
      Math.min(
        500,
        Math.round(Number(body.commissionRupees ?? PRICING_CONFIG.ambassadorCommission)),
      ),
    );

    const db = getAdminDb();

    let resolvedUid = "";
    let resolvedEmail = ambassadorEmailInput;
    let resolvedName = ambassadorNameInput;
    let resolvedPhone = ambassadorPhoneInput;

    if (ambassadorEmailInput) {
      // Strictly allow only signed-up students who have an active Pro pass (or Admin) to become Ambassadors.
      const userQuery = await db
        .collection("users")
        .where("email", "==", ambassadorEmailInput)
        .limit(1)
        .get();
      if (userQuery.empty) {
        return jsonError(
          `No registered account found for ${ambassadorEmailInput}. Ask the student to sign in and purchase Spardha3D Pro first.`,
          400,
        );
      }
      const userDoc = userQuery.docs[0];
      const userData = userDoc.data() ?? {};
      const validUntilMs = userData.validUntil?.toMillis?.();
      const hasActivePro =
        userData.role === "admin" ||
        (userData.isPro === true && (validUntilMs === undefined || validUntilMs > Date.now()));
      if (!hasActivePro) {
        return jsonError(
          `${ambassadorEmailInput} does not have an active Spardha3D Pro pass. Only paid Pro students can be assigned as Brand Ambassadors.`,
          400,
        );
      }

      resolvedUid = userDoc.id;
      resolvedEmail = String(userData.email ?? ambassadorEmailInput).trim().toLowerCase();
      if (!resolvedName) resolvedName = String(userData.name ?? "").trim();
      if (!resolvedPhone) resolvedPhone = String(userData.phone ?? "").trim();

      // 1 Ambassador = 1 Active Dedicated Coupon (check both uid and email).
      const [byUidSnap, byEmailSnap] = await Promise.all([
        db.collection("coupons").where("ambassadorUid", "==", resolvedUid).get(),
        db.collection("coupons").where("ambassadorEmail", "==", resolvedEmail).get(),
      ]);
      const duplicate = [...byUidSnap.docs, ...byEmailSnap.docs].find(
        (d) => d.id !== code && d.data()?.active === true,
      );
      if (duplicate) {
        return jsonError(
          `${resolvedEmail} is already assigned to active coupon ${duplicate.id}. Pause it first or update that coupon.`,
          409,
        );
      }
    }

    const ref = db.collection("coupons").doc(code);
    const existing = await ref.get();

    if (existing.exists) {
      const existingData = existing.data() ?? {};
      const updatePayload: Record<string, unknown> = {
        ambassadorName: resolvedName || existingData.ambassadorName || code,
        ambassadorPhone: resolvedPhone || existingData.ambassadorPhone || "",
        discountRupees,
        commissionRupees,
        active: true,
        updatedAt: FieldValue.serverTimestamp(),
      };
      if (ambassadorEmailInput) {
        updatePayload.ambassadorUid = resolvedUid;
        updatePayload.ambassadorEmail = resolvedEmail;
      }
      await ref.update(updatePayload);
    } else {
      await ref.set({
        code,
        ambassadorName: resolvedName || code,
        ambassadorPhone: resolvedPhone,
        ambassadorUid: resolvedUid,
        ambassadorEmail: resolvedEmail,
        discountRupees,
        commissionRupees,
        active: true,
        totalRedemptions: 0,
        totalCommissionRupees: 0,
        paidCommissionRupees: 0,
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    return NextResponse.json({
      ok: true,
      code,
      ambassadorEmail: resolvedEmail,
      ambassadorUid: resolvedUid,
    });
  } catch (err) {
    return handleRouteError(err, "api/admin/coupons POST");
  }
}

export async function PATCH(req: Request) {
  try {
    await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      code?: unknown;
      active?: unknown;
    };
    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    if (!code || typeof body.active !== "boolean") {
      return jsonError("Provide valid code and active boolean.", 400);
    }

    const db = getAdminDb();
    await db.collection("coupons").doc(code).set(
      {
        code,
        active: body.active,
        updatedAt: FieldValue.serverTimestamp(),
      },
      { merge: true },
    );

    return NextResponse.json({ ok: true, code, active: body.active });
  } catch (err) {
    return handleRouteError(err, "api/admin/coupons PATCH");
  }
}
