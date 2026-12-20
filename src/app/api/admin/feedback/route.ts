import { FieldValue } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import { handleRouteError, jsonError } from "@/lib/server/api-error";
import { getAdminDb, requireAdminUser } from "@/lib/server/firebase-admin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function toMillis(val: unknown): number | null {
  if (!val || typeof val !== "object") return null;
  const fn = (val as { toMillis?: () => number }).toMillis;
  return typeof fn === "function" ? fn.call(val) : null;
}

export async function GET(req: Request) {
  try {
    await requireAdminUser(req);
    const db = getAdminDb();

    const snap = await db
      .collection("feedback")
      .orderBy("createdAt", "desc")
      .limit(50)
      .get();

    const tickets = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        uid: String(data.uid ?? ""),
        email: String(data.email ?? ""),
        studentName: String(data.studentName ?? ""),
        studentPhone: String(data.studentPhone ?? ""),
        district: String(data.district ?? ""),
        category: String(data.category ?? "suggestion"),
        message: String(data.message ?? ""),
        page: String(data.page ?? ""),
        status: String(data.status ?? "open"),
        adminNote: String(data.adminNote ?? ""),
        createdAtMs: toMillis(data.createdAt),
        resolvedAtMs: toMillis(data.resolvedAt),
      };
    });

    return NextResponse.json({ tickets });
  } catch (err) {
    return handleRouteError(err, "api/admin/feedback GET");
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await requireAdminUser(req);
    const body = (await req.json().catch(() => ({}))) as {
      id?: unknown;
      status?: unknown;
      adminNote?: unknown;
    };

    const id = typeof body.id === "string" ? body.id.trim() : "";
    const status = body.status === "resolved" ? "resolved" : body.status === "open" ? "open" : null;
    const adminNote =
      typeof body.adminNote === "string" ? body.adminNote.trim().slice(0, 300) : undefined;

    if (!id || !status) {
      return jsonError("Valid ticket id and status ('open' | 'resolved') are required.", 400);
    }

    const db = getAdminDb();
    const ref = db.collection("feedback").doc(id);
    const snap = await ref.get();
    if (!snap.exists) {
      return jsonError("Feedback ticket not found.", 404);
    }

    const payload: Record<string, unknown> = {
      status,
      updatedAt: FieldValue.serverTimestamp(),
      handledByAdminEmail: admin.email ?? "",
      resolvedAt: status === "resolved" ? FieldValue.serverTimestamp() : null,
    };
    if (adminNote !== undefined) {
      payload.adminNote = adminNote;
    }

    await ref.update(payload);
    return NextResponse.json({ ok: true, id, status });
  } catch (err) {
    return handleRouteError(err, "api/admin/feedback PATCH");
  }
}
