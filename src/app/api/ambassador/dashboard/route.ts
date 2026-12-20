import { NextResponse } from "next/server";
import { handleRouteError } from "@/lib/server/api-error";
import { getAdminDb, requireSignedInUser } from "@/lib/server/firebase-admin";
import { PRICING_CONFIG } from "@/lib/site-config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function toMillis(val: unknown): number | null {
  if (!val || typeof val !== "object") return null;
  const fn = (val as { toMillis?: () => number }).toMillis;
  return typeof fn === "function" ? fn.call(val) : null;
}

function maskStudentName(rawName: string): string {
  const clean = rawName.trim();
  if (!clean) return "Student";
  const parts = clean.split(/\s+/);
  const first = parts[0] ?? "";
  const maskedFirst =
    first.length <= 1 ? `${first}*` : `${first[0]}***`;
  if (parts.length > 1 && parts[1]) {
    return `${maskedFirst} ${parts[1][0]}.`;
  }
  return maskedFirst;
}

export async function GET(req: Request) {
  try {
    const user = await requireSignedInUser(req);
    const db = getAdminDb();
    const emailLower = (user.email ?? "").trim().toLowerCase();

    const queries = [
      db.collection("coupons").where("ambassadorUid", "==", user.uid).limit(5).get(),
    ];
    if (emailLower) {
      queries.push(
        db.collection("coupons").where("ambassadorEmail", "==", emailLower).limit(5).get(),
      );
    }

    const snaps = await Promise.all(queries);
    const seen = new Map<string, FirebaseFirestore.DocumentSnapshot>();
    for (const snap of snaps) {
      for (const doc of snap.docs) {
        seen.set(doc.id, doc);
      }
    }

    if (seen.size === 0) {
      return NextResponse.json({ isAmbassador: false });
    }

    const docs = Array.from(seen.values());
    const chosenDoc = docs.find((d) => d.data()?.active === true) ?? docs[0];
    const code = chosenDoc.id;
    const cData = chosenDoc.data() ?? {};

    const totalCommissionRupees = Number(cData.totalCommissionRupees ?? 0);
    const paidCommissionRupees = Math.max(0, Number(cData.paidCommissionRupees ?? 0));
    const pendingCommissionRupees = Math.max(
      0,
      totalCommissionRupees - paidCommissionRupees,
    );
    const defaultCommission = Number(
      cData.commissionRupees ?? PRICING_CONFIG.ambassadorCommission,
    );

    const [ordersSnap, payoutsSnap] = await Promise.all([
      db.collection("orders").where("couponCode", "==", code).limit(100).get(),
      db
        .collection("coupons")
        .doc(code)
        .collection("payouts")
        .orderBy("paidAt", "desc")
        .limit(50)
        .get(),
    ]);

    const sales = ordersSnap.docs
      .map((d) => {
        const o = d.data();
        const status = String(o.status ?? "created");
        return {
          orderId: d.id,
          studentLabel: maskStudentName(String(o.studentName ?? "")),
          status,
          commissionRupees:
            status === "captured"
              ? Math.max(0, Math.round(Number(o.commissionRupees ?? defaultCommission)))
              : 0,
          createdAtMs: toMillis(o.capturedAt) ?? toMillis(o.createdAt),
        };
      })
      .filter((s) => s.status === "captured" || s.status === "refunded")
      .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0))
      .slice(0, 50);

    const payouts = payoutsSnap.docs.map((d) => {
      const p = d.data();
      return {
        id: d.id,
        amountRupees: Number(p.amountRupees ?? 0),
        note: String(p.note ?? ""),
        paidAtMs: toMillis(p.paidAt),
      };
    });

    return NextResponse.json({
      isAmbassador: true,
      coupon: {
        code,
        active: cData.active === true,
        ambassadorName: String(cData.ambassadorName ?? ""),
        ambassadorPhone: String(cData.ambassadorPhone ?? ""),
        discountRupees: Number(cData.discountRupees ?? PRICING_CONFIG.couponDiscount),
        commissionRupees: defaultCommission,
        totalRedemptions: Number(cData.totalRedemptions ?? 0),
        totalCommissionRupees,
        paidCommissionRupees,
        pendingCommissionRupees,
        lastPayoutAtMs: toMillis(cData.lastPayoutAt),
      },
      sales,
      payouts,
    });
  } catch (err) {
    return handleRouteError(err, "api/ambassador/dashboard GET");
  }
}
