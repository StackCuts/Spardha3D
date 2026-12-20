import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireSignedInUser } from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_CATEGORIES = new Set([
  "bug",
  "content",
  "payment",
  "suggestion",
  "complaint",
]);

function toMillis(val: unknown): number | null {
  if (!val || typeof val !== "object") return null;
  const fn = (val as { toMillis?: () => number }).toMillis;
  return typeof fn === "function" ? fn.call(val) : null;
}

function hasActiveProAccess(data: FirebaseFirestore.DocumentData): boolean {
  if (data.role === "admin") return true;
  if (data.isPro !== true) return false;
  const validUntilMs = data.validUntil?.toMillis?.();
  return validUntilMs === undefined || validUntilMs > Date.now();
}

export async function GET(req: Request) {
  try {
    const user = await requireSignedInUser(req);
    const db = getAdminDb();

    // No composite index needed: fetch by uid and sort in JS.
    const snap = await db
      .collection("feedback")
      .where("uid", "==", user.uid)
      .limit(25)
      .get();

    const tickets = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          id: d.id,
          category: String(data.category ?? "suggestion"),
          message: String(data.message ?? ""),
          page: String(data.page ?? ""),
          status: String(data.status ?? "open"),
          adminNote: String(data.adminNote ?? ""),
          createdAtMs: toMillis(data.createdAt),
          resolvedAtMs: toMillis(data.resolvedAt),
        };
      })
      .sort((a, b) => (b.createdAtMs ?? 0) - (a.createdAtMs ?? 0));

    return NextResponse.json({ tickets });
  } catch (err) {
    return handleRouteError(err, "api/feedback GET");
  }
}

export async function POST(req: Request) {
  try {
    const user = await requireSignedInUser(req);
    const db = getAdminDb();

    const userSnap = await db.collection("users").doc(user.uid).get();
    const userData = userSnap.data() ?? {};
    if (!hasActiveProAccess(userData)) {
      return jsonError(
        "Priority in-app feedback & complaints are available only to active Spardha3D Pro subscribers. For payment or urgent help, please use WhatsApp or Email.",
        403,
      );
    }

    const body = (await req.json().catch(() => ({}))) as {
      category?: unknown;
      message?: unknown;
      page?: unknown;
      website?: unknown; // honeypot
    };

    // Silent honeypot drop for bots.
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "ignored" });
    }

    const category =
      typeof body.category === "string" && ALLOWED_CATEGORIES.has(body.category)
        ? body.category
        : "suggestion";
    const message =
      typeof body.message === "string" ? body.message.trim().slice(0, 1000) : "";
    const page =
      typeof body.page === "string" ? body.page.trim().slice(0, 120) : "";

    if (message.length < 10) {
      return jsonError("Please describe your feedback or issue in at least 10 characters.", 400);
    }

    const ref = db.collection("feedback").doc();
    await ref.set({
      uid: user.uid,
      email: String(user.email ?? userData.email ?? ""),
      studentName: String(userData.name ?? "").trim(),
      studentPhone: String(userData.phone ?? "").trim(),
      district: String(userData.district ?? "").trim(),
      category,
      message,
      page,
      status: "open",
      adminNote: "",
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, id: ref.id });
  } catch (err) {
    return handleRouteError(err, "api/feedback POST");
  }
}
