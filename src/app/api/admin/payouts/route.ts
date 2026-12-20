import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const admin = await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      code?: unknown;
      amountRupees?: unknown;
      note?: unknown;
    };

    const code = typeof body.code === "string" ? body.code.trim().toUpperCase() : "";
    const amountRupees = Math.round(Number(body.amountRupees ?? 0));
    const note =
      typeof body.note === "string" ? body.note.trim().slice(0, 120) : "";

    if (!code) {
      return jsonError("Coupon code is required.", 400);
    }
    if (!Number.isFinite(amountRupees) || amountRupees <= 0) {
      return jsonError("Enter a valid payout amount greater than ₹0.", 400);
    }

    const db = getAdminDb();
    const couponRef = db.collection("coupons").doc(code);
    const payoutRef = couponRef.collection("payouts").doc();

    const result = await db.runTransaction(async (tx) => {
      const snap = await tx.get(couponRef);
      if (!snap.exists) {
        return { error: `Coupon ${code} not found.`, status: 404 as const };
      }

      const data = snap.data() ?? {};
      const totalCommissionRupees = Number(data.totalCommissionRupees ?? 0);
      const prevPaid = Math.max(0, Number(data.paidCommissionRupees ?? 0));
      const pending = Math.max(0, totalCommissionRupees - prevPaid);

      if (amountRupees > pending) {
        return {
          error: `Amount ₹${amountRupees} exceeds pending balance ₹${pending}.`,
          status: 400 as const,
        };
      }

      const nextPaid = prevPaid + amountRupees;
      tx.update(couponRef, {
        paidCommissionRupees: nextPaid,
        lastPayoutAt: FieldValue.serverTimestamp(),
        lastPayoutNote: note,
        updatedAt: FieldValue.serverTimestamp(),
      });
      tx.set(payoutRef, {
        amountRupees,
        note,
        paidByAdminEmail: admin.email ?? "",
        paidAt: FieldValue.serverTimestamp(),
      });

      return {
        status: 200 as const,
        code,
        amountRupees,
        paidCommissionRupees: nextPaid,
        pendingCommissionRupees: Math.max(0, totalCommissionRupees - nextPaid),
      };
    });

    if ("error" in result) {
      return jsonError(result.error ?? "Unable to record payout.", result.status);
    }

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return handleRouteError(err, "api/admin/payouts POST");
  }
}
