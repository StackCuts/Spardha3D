"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BadgeIndianRupee,
  CheckCircle2,
  Crown,
  MessageCircle,
  MessageSquareText,
  Phone,
  Plus,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Users,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { PRICING_CONFIG } from "@/lib/site-config";

function formatPhoneWaHref(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `https://wa.me/91${digits}`;
  if (digits.length >= 11) return `https://wa.me/${digits}`;
  return null;
}

function formatOrderDate(ms: number | null): string | null {
  if (!ms) return null;
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ms));
  } catch {
    return null;
  }
}

function formatTelHref(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length < 10) return null;
  return digits.length === 10 ? `tel:+91${digits}` : `tel:+${digits}`;
}

interface AdminOverviewData {
  summary: {
    totalRevenueRupees: number;
    paidOrdersCount: number;
    totalCommissionRupees: number;
    totalPaidCommissionRupees: number;
    pendingPayoutRupees: number;
    proUsersCount: number;
    totalUsersCount: number;
  };
  orders: {
    orderId: string;
    uid: string;
    email: string;
    studentName: string;
    studentPhone: string;
    amountPaidPaise: number;
    couponCode: string;
    status: string;
    source: string;
    paymentId: string;
    failedReason: string;
    createdAtMs: number | null;
  }[];
  coupons: {
    code: string;
    ambassadorName: string;
    ambassadorPhone: string;
    ambassadorEmail: string;
    ambassadorUid: string;
    discountRupees: number;
    commissionRupees: number;
    active: boolean;
    totalRedemptions: number;
    totalCommissionRupees: number;
    paidCommissionRupees: number;
    pendingCommissionRupees: number;
    overpaidRupees: number;
    lastPayoutAtMs: number | null;
  }[];
  users: {
    uid: string;
    name: string;
    phone: string;
    email: string;
    district: string;
    role: string;
    isPro: boolean;
    plan: string;
    couponCode: string;
  }[];
}

export default function AdminPage() {
  const { user, authReady, isAdmin, getIdToken, refreshUserState } = useAuth();
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Coupon form
  const [code, setCode] = useState("");
  const [ambName, setAmbName] = useState("");
  const [ambPhone, setAmbPhone] = useState("");
  const [ambEmail, setAmbEmail] = useState("");
  const [discount, setDiscount] = useState(String(PRICING_CONFIG.couponDiscount));
  const [commission, setCommission] = useState(String(PRICING_CONFIG.ambassadorCommission));
  const [couponBusy, setCouponBusy] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  // Manual payout inline form
  const [payoutCode, setPayoutCode] = useState<string | null>(null);
  const [payoutAmount, setPayoutAmount] = useState("");
  const [payoutNote, setPayoutNote] = useState("");
  const [payoutBusy, setPayoutBusy] = useState(false);

  // Manual Grant/Revoke form
  const [studentEmail, setStudentEmail] = useState("");
  const [grantBusy, setGrantBusy] = useState(false);

  // Student Feedback / Complaints tickets
  const [tickets, setTickets] = useState<
    {
      id: string;
      email: string;
      studentName: string;
      studentPhone: string;
      district: string;
      category: string;
      message: string;
      page: string;
      status: string;
      adminNote: string;
      createdAtMs: number | null;
    }[]
  >([]);
  const [ticketReplyDrafts, setTicketReplyDrafts] = useState<Record<string, string>>({});
  const [ticketBusyId, setTicketBusyId] = useState<string | null>(null);

  const fetchOverviewData = useCallback(async () => {
    const token = await getIdToken();
    if (!token) throw new Error("Not signed in");
    const res = await fetch("/api/admin/overview", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const json = (await res.json()) as AdminOverviewData & { error?: string };
    if (!res.ok) {
      throw new Error(json.error ?? `HTTP ${res.status}`);
    }
    return json as AdminOverviewData;
  }, [getIdToken]);

  const fetchFeedbackTickets = useCallback(async () => {
    const token = await getIdToken();
    if (!token) return [];
    const res = await fetch("/api/admin/feedback", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      tickets?: typeof tickets;
    };
    return json.tickets ?? [];
  }, [getIdToken]);

  const loadOverview = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [json, tk] = await Promise.all([fetchOverviewData(), fetchFeedbackTickets()]);
      setData(json);
      setTickets(tk);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load admin overview.");
    } finally {
      setLoading(false);
    }
  }, [fetchOverviewData, fetchFeedbackTickets]);

  const handleUpdateTicket = async (id: string, status: "open" | "resolved") => {
    setTicketBusyId(id);
    setError(null);
    try {
      const token = await getIdToken();
      const draftNote = ticketReplyDrafts[id]?.trim();
      const res = await fetch("/api/admin/feedback", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          id,
          status,
          ...(draftNote !== undefined && draftNote.length > 0 ? { adminNote: draftNote } : {}),
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Ticket update failed");
      setActionMsg(`Ticket marked ${status}.`);
      setTickets(await fetchFeedbackTickets());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ticket update error");
    } finally {
      setTicketBusyId(null);
    }
  };

  useEffect(() => {
    if (!authReady || !user || !isAdmin) return;
    let cancelled = false;
    void Promise.all([fetchOverviewData(), fetchFeedbackTickets()])
      .then(([json, tk]) => {
        if (!cancelled) {
          setData(json);
          setTickets(tk);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load admin overview.",
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user, isAdmin, fetchOverviewData, fetchFeedbackTickets]);

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    setCouponBusy(true);
    setActionMsg(null);
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/admin/coupons", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          code: code.trim().toUpperCase(),
          ambassadorName: ambName.trim(),
          ambassadorPhone: ambPhone.trim(),
          ambassadorEmail: ambEmail.trim().toLowerCase(),
          discountRupees: Number(discount),
          commissionRupees: Number(commission),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; code?: string; error?: string };
      if (!res.ok) throw new Error(json.error ?? "Failed to save coupon.");
      setActionMsg(`Coupon ${json.code} saved!`);
      setCode("");
      setAmbName("");
      setAmbPhone("");
      setAmbEmail("");
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Coupon error");
    } finally {
      setCouponBusy(false);
    }
  };

  const handleRecordPayout = async (couponCode: string) => {
    const amt = Math.round(Number(payoutAmount));
    if (!Number.isFinite(amt) || amt <= 0) {
      setError("Enter a valid payout amount greater than ₹0.");
      return;
    }
    setPayoutBusy(true);
    setActionMsg(null);
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/admin/payouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          code: couponCode,
          amountRupees: amt,
          note: payoutNote.trim(),
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        amountRupees?: number;
        code?: string;
        error?: string;
      };
      if (!res.ok) throw new Error(json.error ?? "Failed to record payout.");
      setActionMsg(`Recorded ₹${json.amountRupees} payout for ${json.code}.`);
      setPayoutCode(null);
      setPayoutAmount("");
      setPayoutNote("");
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payout error");
    } finally {
      setPayoutBusy(false);
    }
  };

  const handleToggleCoupon = async (couponCode: string, active: boolean) => {
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/admin/coupons", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ code: couponCode, active }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Update failed");
      await loadOverview();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Toggle failed");
    }
  };

  const handleGrantPro = async (grant: boolean) => {
    const emailClean = studentEmail.trim();
    if (!emailClean) return;
    if (
      !grant &&
      typeof window !== "undefined" &&
      !window.confirm(`Revoke Spardha3D Pro access from ${emailClean}?`)
    ) {
      return;
    }
    setGrantBusy(true);
    setActionMsg(null);
    setError(null);
    try {
      const token = await getIdToken();
      const res = await fetch("/api/admin/grant-pro", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email: emailClean, grant }),
      });
      const json = (await res.json()) as { email?: string; error?: string };
      if (!res.ok) throw new Error(json.error ?? "Action failed");
      setActionMsg(
        grant
          ? `Granted Spardha3D Pro Pass to ${json.email}`
          : `Revoked Pro access from ${json.email}`,
      );
      setStudentEmail("");
      await Promise.all([loadOverview(), refreshUserState()]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Grant error");
    } finally {
      setGrantBusy(false);
    }
  };

  if (!authReady) {
    return (
      <AppShell title="Admin Panel" backHref="/profile">
        <div className="p-4 text-sm text-ink-muted">Checking admin session…</div>
      </AppShell>
    );
  }

  if (!user || !isAdmin) {
    return (
      <AppShell title="Admin Panel" backHref="/home">
        <div className="p-4">
          <Card className="border-red-200 bg-white shadow-none">
            <CardContent className="p-5 text-center space-y-3">
              <ShieldAlert className="mx-auto h-9 w-9 text-red-500" />
              <h1 className="text-base font-extrabold text-ink">
                Admin Access Required
              </h1>
              <p className="text-xs text-ink-muted">
                Sign in with your authorized Spardha3D Admin Google account to manage coupons,
                orders, and student Pro passes.
              </p>
              <div className="flex justify-center gap-2 pt-1">
                {!user && (
                  <Link
                    href="/login"
                    className="inline-flex min-h-9 items-center justify-center rounded-lg bg-saffron-cta px-3 text-xs font-semibold text-white transition-colors hover:bg-saffron-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                  >
                    Go to Login
                  </Link>
                )}
                <Link
                  href="/home"
                  className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-ink transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  Back to Home
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  const isInitialLoading = !data && !error;

  return (
    <AppShell title="Admin Panel" backHref="/profile">
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
            <div className="min-w-0">
              <h1 className="text-base font-extrabold text-ink">
                Spardha3D Admin
              </h1>
              <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void loadOverview()}
            disabled={loading || isInitialLoading}
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading || isInitialLoading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900"
          >
            {error}
          </div>
        )}

        {actionMsg && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
            {actionMsg}
          </div>
        )}

        {isInitialLoading && (
          <div className="space-y-3" aria-live="polite" aria-busy="true">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-24 animate-pulse rounded-2xl border border-border bg-white" />
              <div className="h-24 animate-pulse rounded-2xl border border-border bg-white" />
            </div>
            <div className="h-44 animate-pulse rounded-2xl border border-border bg-white" />
            <p className="text-center text-xs text-ink-muted">Loading admin overview…</p>
          </div>
        )}

        {data && (
          <>
            {/* KPI Summary */}
            <div className="grid grid-cols-2 gap-2.5">
              <Card className="border-border shadow-none">
                <CardContent className="p-3.5">
                  <p className="text-[11px] font-semibold text-ink-muted flex items-center gap-1">
                    <BadgeIndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                    Revenue
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-ink tabular-nums">
                    ₹{data.summary.totalRevenueRupees}
                  </p>
                  <p className="text-[10px] text-ink-muted tabular-nums">
                    {data.summary.paidOrdersCount} paid orders
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border shadow-none">
                <CardContent className="p-3.5">
                  <p className="text-[11px] font-semibold text-ink-muted flex items-center gap-1">
                    <Crown className="h-3.5 w-3.5 text-amber-500" />
                    Pro / Users
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-ink tabular-nums">
                    {data.summary.proUsersCount} / {data.summary.totalUsersCount}
                  </p>
                  <p className="text-[10px] text-ink-muted tabular-nums">
                    Pending payouts: ₹{data.summary.pendingPayoutRupees}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Create Ambassador Coupon */}
            <Card className="border-border shadow-none">
              <CardContent className="p-4 space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink flex items-center gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-saffron-cta" />
                  Add / Update Ambassador Coupon
                </h2>
                <form onSubmit={handleSaveCoupon} className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="coupon-code" className="block text-[10px] font-semibold text-ink-muted">
                        Coupon Code
                      </label>
                      <input
                        id="coupon-code"
                        type="text"
                        required
                        placeholder="RAHUL50"
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs uppercase text-ink focus:border-brand-action focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="amb-name" className="block text-[10px] font-semibold text-ink-muted">
                        Ambassador Name
                      </label>
                      <input
                        id="amb-name"
                        type="text"
                        placeholder="Full name"
                        value={ambName}
                        onChange={(e) => setAmbName(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand-action focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="amb-email" className="block text-[10px] font-semibold text-ink-muted">
                      Ambassador Google Email (Paid Pro student only)
                    </label>
                    <input
                      id="amb-email"
                      type="email"
                      placeholder="student@gmail.com (leave blank for private promo)"
                      value={ambEmail}
                      onChange={(e) => setAmbEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand-action focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="amb-phone" className="block text-[10px] font-semibold text-ink-muted">
                        Phone
                      </label>
                      <input
                        id="amb-phone"
                        type="tel"
                        inputMode="tel"
                        placeholder="10-digit"
                        value={ambPhone}
                        onChange={(e) => setAmbPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink tabular-nums focus:border-brand-action focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="coupon-discount" className="block text-[10px] font-semibold text-ink-muted">
                        Discount ₹
                      </label>
                      <input
                        id="coupon-discount"
                        type="number"
                        min={0}
                        max={PRICING_CONFIG.allExamPassPrice - 1}
                        placeholder="50"
                        value={discount}
                        onChange={(e) => setDiscount(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink tabular-nums focus:border-brand-action focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="coupon-commission" className="block text-[10px] font-semibold text-ink-muted">
                        Comm. ₹
                      </label>
                      <input
                        id="coupon-commission"
                        type="number"
                        min={0}
                        max={500}
                        placeholder="50"
                        value={commission}
                        onChange={(e) => setCommission(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink tabular-nums focus:border-brand-action focus:outline-none"
                      />
                    </div>
                  </div>
                  <Button type="submit" size="sm" variant="default" disabled={couponBusy}>
                    <Plus className="h-3.5 w-3.5" />
                    {couponBusy ? "Saving…" : "Save Coupon"}
                  </Button>
                </form>

                {data.coupons.length > 0 && (
                  <div className="divide-y divide-border border-t border-border pt-2">
                    {data.coupons.map((c) => {
                      const isPayoutOpen = payoutCode === c.code;
                      return (
                        <div key={c.code} className="py-2.5 text-xs space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 space-y-0.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-extrabold text-ink">{c.code}</span>
                                <Badge variant={c.active ? "success" : "outline"} className="text-[10px]">
                                  {c.active ? "Active" : "Paused"}
                                </Badge>
                                {c.pendingCommissionRupees > 0 && (
                                  <Badge variant="default" className="bg-saffron-soft text-saffron-hover text-[10px] tabular-nums">
                                    Pending ₹{c.pendingCommissionRupees}
                                  </Badge>
                                )}
                                {c.overpaidRupees > 0 && (
                                  <Badge variant="outline" className="border-amber-300 text-amber-800 text-[10px] tabular-nums">
                                    Adj. -₹{c.overpaidRupees}
                                  </Badge>
                                )}
                              </div>
                              <p className="truncate text-[11px] text-ink-muted">
                                {c.ambassadorName || "Ambassador"}
                                {c.ambassadorEmail ? ` • ${c.ambassadorEmail}` : ""}
                              </p>
                              <p className="text-[11px] text-ink-muted tabular-nums">
                                {c.totalRedemptions} sales • Earned ₹{c.totalCommissionRupees} • Paid ₹{c.paidCommissionRupees}
                              </p>
                              {c.ambassadorPhone && (
                                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                                  {formatTelHref(c.ambassadorPhone) && (
                                    <a
                                      href={formatTelHref(c.ambassadorPhone)!}
                                      className="inline-flex items-center gap-1 text-brand hover:underline"
                                    >
                                      <Phone className="h-3 w-3" />
                                      {c.ambassadorPhone}
                                    </a>
                                  )}
                                  {formatPhoneWaHref(c.ambassadorPhone) && (
                                    <a
                                      href={formatPhoneWaHref(c.ambassadorPhone)!}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                                    >
                                      <MessageCircle className="h-3 w-3" />
                                      WhatsApp
                                    </a>
                                  )}
                                </div>
                              )}
                            </div>
                            <div className="flex shrink-0 flex-col gap-1.5">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => void handleToggleCoupon(c.code, !c.active)}
                              >
                                {c.active ? "Pause" : "Activate"}
                              </Button>
                              {c.pendingCommissionRupees > 0 && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="accent"
                                  onClick={() => {
                                    if (isPayoutOpen) {
                                      setPayoutCode(null);
                                    } else {
                                      setPayoutCode(c.code);
                                      setPayoutAmount(String(c.pendingCommissionRupees));
                                      setPayoutNote("");
                                    }
                                  }}
                                >
                                  {isPayoutOpen ? "Cancel" : "Mark Paid"}
                                </Button>
                              )}
                            </div>
                          </div>

                          {isPayoutOpen && (
                            <div className="flex flex-wrap items-end gap-2 rounded-xl border border-orange-200 bg-saffron-soft/40 p-2.5">
                              <div className="w-24 space-y-1">
                                <label
                                  htmlFor={`payout-amt-${c.code}`}
                                  className="block text-[10px] font-semibold text-ink-muted"
                                >
                                  Amount ₹
                                </label>
                                <input
                                  id={`payout-amt-${c.code}`}
                                  type="number"
                                  min={1}
                                  max={c.pendingCommissionRupees}
                                  value={payoutAmount}
                                  onChange={(e) => setPayoutAmount(e.target.value)}
                                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs tabular-nums focus:border-brand-action focus:outline-none"
                                />
                              </div>
                              <div className="min-w-[140px] flex-1 space-y-1">
                                <label
                                  htmlFor={`payout-note-${c.code}`}
                                  className="block text-[10px] font-semibold text-ink-muted"
                                >
                                  UPI / Note (optional)
                                </label>
                                <input
                                  id={`payout-note-${c.code}`}
                                  type="text"
                                  placeholder="GPay ref / Cash"
                                  value={payoutNote}
                                  onChange={(e) => setPayoutNote(e.target.value)}
                                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs focus:border-brand-action focus:outline-none"
                                />
                              </div>
                              <Button
                                type="button"
                                size="sm"
                                variant="default"
                                disabled={payoutBusy}
                                onClick={() => void handleRecordPayout(c.code)}
                              >
                                {payoutBusy ? "Saving…" : "Confirm Paid"}
                              </Button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Manual Grant / Revoke Pro */}
            <Card className="border-border shadow-none">
              <CardContent className="p-4 space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-brand-action" />
                  Manual Pro Access (Cash / Support)
                </h2>
                <div className="space-y-1">
                  <label htmlFor="manual-student-email" className="block text-[10px] font-semibold text-ink-muted">
                    Student Google Email
                  </label>
                  <input
                    id="manual-student-email"
                    type="email"
                    placeholder="student@gmail.com"
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand-action focus:outline-none"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="accent"
                    disabled={grantBusy || !studentEmail.trim()}
                    onClick={() => void handleGrantPro(true)}
                  >
                    Grant Pro Pass
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={grantBusy || !studentEmail.trim()}
                    onClick={() => void handleGrantPro(false)}
                  >
                    Revoke
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Recent Orders */}
            <Card className="border-border shadow-none">
              <CardContent className="p-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink tabular-nums">
                  Recent Razorpay Orders ({data.orders.length})
                </h2>
                {data.orders.length === 0 ? (
                  <p className="text-xs text-ink-muted">No orders yet.</p>
                ) : (
                  <div className="divide-y divide-border">
                    {data.orders.map((o) => {
                      const dateStr = formatOrderDate(o.createdAtMs);
                      return (
                        <div key={o.orderId} className="py-2 text-xs space-y-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate font-semibold text-ink">
                              {o.studentName || o.email || o.uid}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="font-bold text-ink tabular-nums">
                                ₹{Math.round(o.amountPaidPaise / 100)}
                              </span>
                              <Badge
                                variant={
                                  o.status === "captured"
                                    ? "success"
                                    : o.status === "failed" || o.status === "refunded"
                                      ? "outline"
                                      : "default"
                                }
                                className="text-[10px]"
                              >
                                {o.status}
                              </Badge>
                            </div>
                          </div>
                          {(o.email || o.studentPhone) && (
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-ink-muted">
                              {o.email && <span className="truncate">{o.email}</span>}
                              {o.studentPhone && (
                                <span className="inline-flex items-center gap-2 shrink-0">
                                  {formatTelHref(o.studentPhone) ? (
                                    <a
                                      href={formatTelHref(o.studentPhone)!}
                                      className="inline-flex items-center gap-0.5 font-semibold text-brand hover:underline"
                                    >
                                      <Phone className="h-3 w-3" />
                                      {o.studentPhone}
                                    </a>
                                  ) : (
                                    <span>{o.studentPhone}</span>
                                  )}
                                  {formatPhoneWaHref(o.studentPhone) && (
                                    <a
                                      href={formatPhoneWaHref(o.studentPhone)!}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-0.5 font-semibold text-emerald-700 hover:underline"
                                    >
                                      <MessageCircle className="h-3 w-3" />
                                      WA
                                    </a>
                                  )}
                                </span>
                              )}
                            </div>
                          )}
                          <p className="text-[10px] text-ink-muted truncate tabular-nums">
                            {dateStr ? `${dateStr} • ` : ""}
                            Order: {o.orderId}
                            {o.couponCode ? ` • Coupon: ${o.couponCode}` : ""}
                            {o.failedReason ? ` • ${o.failedReason}` : ""}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Recent Registered Users */}
            <Card className="border-border shadow-none">
              <CardContent className="p-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink tabular-nums">
                  Registered Users ({data.users.length})
                </h2>
                {data.users.length === 0 ? (
                  <p className="text-xs text-ink-muted">No users yet.</p>
                ) : (
                  <div className="divide-y divide-border max-h-80 overflow-y-auto pr-1">
                    {data.users.map((u) => (
                      <div key={u.uid} className="flex items-start justify-between gap-2 py-2 text-xs">
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate font-semibold text-ink">
                              {u.name || u.email || u.uid}
                            </span>
                            <Badge variant={u.isPro ? "success" : "outline"} className="text-[10px]">
                              {u.role === "admin" ? "Admin" : u.isPro ? "Pro" : "Free"}
                            </Badge>
                          </div>
                          <p className="truncate text-[11px] text-ink-muted">
                            {u.email}
                            {u.district ? ` • ${u.district}` : ""}
                            {u.couponCode ? ` • ${u.couponCode}` : ""}
                          </p>
                          {u.phone && (
                            <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold">
                              {formatTelHref(u.phone) && (
                                <a
                                  href={formatTelHref(u.phone)!}
                                  className="inline-flex items-center gap-0.5 text-brand hover:underline"
                                >
                                  <Phone className="h-3 w-3" />
                                  {u.phone}
                                </a>
                              )}
                              {formatPhoneWaHref(u.phone) && (
                                <a
                                  href={formatPhoneWaHref(u.phone)!}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-0.5 text-emerald-700 hover:underline"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  WA
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                        {u.email && (
                          <div className="flex shrink-0 flex-col gap-1">
                            <button
                              type="button"
                              onClick={() => setStudentEmail(u.email)}
                              className="rounded-lg border border-border bg-canvas px-2 py-1 text-[10px] font-semibold text-ink hover:bg-brand-soft hover:text-brand cursor-pointer"
                            >
                              Fill
                            </button>
                            {(u.isPro || u.role === "admin") && (
                              <button
                                type="button"
                                onClick={() => {
                                  setAmbEmail(u.email);
                                  if (u.name) setAmbName(u.name);
                                  if (u.phone) setAmbPhone(u.phone);
                                  setActionMsg(`Filled Ambassador details for ${u.email}. Enter a Coupon Code above & click Save.`);
                                }}
                                className="rounded-lg border border-orange-200 bg-saffron-soft px-2 py-1 text-[10px] font-bold text-saffron-hover hover:bg-orange-100 cursor-pointer"
                              >
                                Amb
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Student Feedback & Complaints */}
            <Card className="border-border shadow-none">
              <CardContent className="p-4 space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink flex items-center gap-1.5 tabular-nums">
                  <MessageSquareText className="h-3.5 w-3.5 text-brand-action" />
                  Feedback &amp; Complaints ({tickets.length})
                </h2>
                {tickets.length === 0 ? (
                  <p className="text-xs text-ink-muted">No student tickets yet.</p>
                ) : (
                  <div className="divide-y divide-border max-h-96 overflow-y-auto pr-1">
                    {tickets.map((tk) => (
                      <div key={tk.id} className="space-y-1.5 py-2.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                            <span className="font-bold text-ink truncate">
                              {tk.studentName || tk.email}
                            </span>
                            <Badge variant="outline" className="text-[10px] capitalize">
                              {tk.category}
                            </Badge>
                            <Badge
                              variant={tk.status === "resolved" ? "success" : "default"}
                              className="text-[10px]"
                            >
                              {tk.status}
                            </Badge>
                          </div>
                          <span className="text-[10px] text-ink-muted tabular-nums">
                            {formatOrderDate(tk.createdAtMs) ?? ""}
                          </span>
                        </div>
                        {tk.page && (
                          <p className="text-[10px] font-semibold text-brand">
                            Ref: {tk.page}
                          </p>
                        )}
                        <p className="text-xs leading-relaxed text-ink">{tk.message}</p>
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold text-ink-muted">
                          {tk.email && <span className="truncate">{tk.email}</span>}
                          {tk.studentPhone && (
                            <>
                              {formatTelHref(tk.studentPhone) && (
                                <a
                                  href={formatTelHref(tk.studentPhone)!}
                                  className="inline-flex items-center gap-0.5 text-brand hover:underline"
                                >
                                  <Phone className="h-3 w-3" />
                                  {tk.studentPhone}
                                </a>
                              )}
                              {formatPhoneWaHref(tk.studentPhone) && (
                                <a
                                  href={formatPhoneWaHref(tk.studentPhone)!}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-0.5 text-emerald-700 hover:underline"
                                >
                                  <MessageCircle className="h-3 w-3" />
                                  WA
                                </a>
                              )}
                            </>
                          )}
                        </div>
                        {tk.adminNote && (
                          <p className="rounded-lg bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-900 border border-emerald-200">
                            Reply: {tk.adminNote}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <input
                            type="text"
                            maxLength={300}
                            placeholder="Short reply note (optional)"
                            value={ticketReplyDrafts[tk.id] ?? ""}
                            onChange={(e) =>
                              setTicketReplyDrafts((prev) => ({
                                ...prev,
                                [tk.id]: e.target.value,
                              }))
                            }
                            className="min-w-[160px] flex-1 rounded-lg border border-slate-300 bg-white px-2 py-1 text-[11px] focus:border-brand-action focus:outline-none"
                          />
                          <Button
                            type="button"
                            size="sm"
                            variant={tk.status === "resolved" ? "outline" : "default"}
                            disabled={ticketBusyId === tk.id}
                            onClick={() =>
                              void handleUpdateTicket(
                                tk.id,
                                tk.status === "resolved" ? "open" : "resolved",
                              )
                            }
                          >
                            {tk.status === "resolved" ? "Reopen" : "Resolve"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}
