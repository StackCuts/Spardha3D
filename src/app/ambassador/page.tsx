"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  BadgeIndianRupee,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Link2,
  Megaphone,
  MessageCircle,
  RefreshCw,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG, SITE_CONFIG } from "@/lib/site-config";

interface AmbassadorDashboardData {
  isAmbassador: boolean;
  coupon?: {
    code: string;
    active: boolean;
    ambassadorName: string;
    ambassadorPhone: string;
    discountRupees: number;
    commissionRupees: number;
    totalRedemptions: number;
    totalCommissionRupees: number;
    paidCommissionRupees: number;
    pendingCommissionRupees: number;
    lastPayoutAtMs: number | null;
  };
  sales?: {
    orderId: string;
    studentLabel: string;
    status: string;
    commissionRupees: number;
    createdAtMs: number | null;
  }[];
  payouts?: {
    id: string;
    amountRupees: number;
    note: string;
    paidAtMs: number | null;
  }[];
}

function formatDate(ms: number | null): string {
  if (!ms) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(ms));
  } catch {
    return "—";
  }
}

export default function AmbassadorPage() {
  const { t } = useLanguage();
  const { user, authReady, getIdToken } = useAuth();
  const [data, setData] = useState<AmbassadorDashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const fetchDashboard = useCallback(async () => {
    const token = await getIdToken();
    if (!token) throw new Error("Not signed in");
    const res = await fetch("/api/ambassador/dashboard", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const json = (await res.json()) as AmbassadorDashboardData & { error?: string };
    if (!res.ok) throw new Error(json.error ?? `HTTP ${res.status}`);
    return json;
  }, [getIdToken]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    setError(null);
    try {
      setData(await fetchDashboard());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard.");
    } finally {
      setRefreshing(false);
    }
  }, [fetchDashboard]);

  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;
    void fetchDashboard()
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load dashboard.");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user, fetchDashboard]);

  const handleCopy = async (text: string, type: "code" | "link") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "code") {
        setCopiedCode(true);
        window.setTimeout(() => setCopiedCode(false), 1800);
      } else {
        setCopiedLink(true);
        window.setTimeout(() => setCopiedLink(false), 1800);
      }
    } catch {
      // Clipboard API may be blocked in restricted webviews.
    }
  };

  if (!authReady) {
    return (
      <AppShell
        title={t({
          mr: "अ‍ॅम्बेसेडर डॅशबोर्ड",
          semi: "Ambassador Dashboard",
          en: "Ambassador Dashboard",
        })}
        backHref="/profile"
      >
        <div className="p-4 text-sm text-ink-muted">Checking account…</div>
      </AppShell>
    );
  }

  if (!user) {
    return (
      <AppShell
        title={t({
          mr: "अ‍ॅम्बेसेडर डॅशबोर्ड",
          semi: "Ambassador Dashboard",
          en: "Ambassador Dashboard",
        })}
        backHref="/home"
      >
        <div className="p-4">
          <Card className="border-border bg-white shadow-none">
            <CardContent className="space-y-3 p-5 text-center">
              <Megaphone className="mx-auto h-9 w-9 text-saffron-cta" />
              <h1 className="text-base font-extrabold text-ink">
                {t({
                  mr: "अ‍ॅम्बेसेडर डॅशबोर्ड पाहण्यासाठी लॉगिन करा",
                  semi: "Sign in for Ambassador Dashboard",
                  en: "Sign in for Ambassador Dashboard",
                })}
              </h1>
              <p className="text-xs text-ink-muted">
                {t({
                  mr: "तुमचा कूपन कोड, सेल्स आणि कमिशन पाहण्यासाठी तुमच्या Google खात्याने लॉगिन करा.",
                  semi: "तुमचा coupon code, sales आणि commission पाहण्यासाठी Google login करा.",
                  en: "Sign in with your assigned Google account to view your coupon sales and payouts.",
                })}
              </p>
              <Link
                href="/login?next=/ambassador"
                className="inline-flex min-h-9 items-center justify-center rounded-lg bg-saffron-cta px-4 text-xs font-semibold text-white hover:bg-saffron-hover"
              >
                {t({ mr: "लॉगिन करा", semi: "Go to Login", en: "Go to Login" })}
              </Link>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    );
  }

  const isLoading = !data && !error;
  const coupon = data?.coupon;
  const shareUrl = coupon
    ? `${SITE_CONFIG.websiteUrl}/upgrade?ref=${encodeURIComponent(coupon.code)}`
    : SITE_CONFIG.websiteUrl;
  const whatsappText = coupon
    ? `स्पर्धा परीक्षा (MPSC / तलाठी / पोलीस भरती) गणित व बुद्धिमत्ता 3D ट्रिक्ससह शिका — Spardha3D 1-Year Pass वर माझा कोड *${coupon.code}* वापरा आणि ₹${coupon.discountRupees} सूट मिळवा (फक्त ₹${Math.max(1, PRICING_CONFIG.allExamPassPrice - coupon.discountRupees)}): ${shareUrl}`
    : "";
  const whatsappHref = coupon
    ? `https://wa.me/?text=${encodeURIComponent(whatsappText)}`
    : "#";

  return (
    <AppShell
      title={t({
        mr: "अ‍ॅम्बेसेडर डॅशबोर्ड",
        semi: "Ambassador Dashboard",
        en: "Ambassador Dashboard",
      })}
      backHref="/profile"
    >
      <div className="space-y-4 p-4">
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900"
          >
            {error}
          </div>
        )}

        {isLoading && (
          <div className="space-y-3" aria-busy="true">
            <div className="h-36 animate-pulse rounded-2xl border border-border bg-white" />
            <div className="grid grid-cols-2 gap-2.5">
              <div className="h-24 animate-pulse rounded-2xl border border-border bg-white" />
              <div className="h-24 animate-pulse rounded-2xl border border-border bg-white" />
            </div>
          </div>
        )}

        {data && !data.isAmbassador && (
          <Card className="border-border bg-white shadow-none">
            <CardContent className="space-y-3 p-5 text-center">
              <ShieldAlert className="mx-auto h-9 w-9 text-amber-500" />
              <h1 className="text-base font-extrabold text-ink">
                {t({
                  mr: "अ‍ॅम्बेसेडर कोड अजून सक्रिय नाही",
                  semi: "No Ambassador Code Linked",
                  en: "No Ambassador Code Linked",
                })}
              </h1>
              <p className="text-xs leading-relaxed text-ink-muted">
                {t({
                  mr: "Spardha3D अ‍ॅम्बेसेडर प्रोग्राम फक्त निवडक पेड (Pro) विद्यार्थ्यांसाठी आहे. तुम्हाला अ‍ॅम्बेसेडर बनायचे असल्यास टीमशी संपर्क साधा.",
                  semi: "Spardha3D Ambassador program फक्त निवडक paid (Pro) विद्यार्थ्यांसाठी आहे. इच्छुक असल्यास support शी संपर्क साधा.",
                  en: "The Spardha3D Brand Ambassador program is invite-only for paid Pro students. Contact support if you would like to apply.",
                })}
              </p>
              <Link
                href="/profile"
                className="inline-flex min-h-9 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-ink hover:bg-slate-50"
              >
                {t({ mr: "प्रोफाइलवर परत जा", semi: "Back to Profile", en: "Back to Profile" })}
              </Link>
            </CardContent>
          </Card>
        )}

        {data && data.isAmbassador && coupon && (
          <>
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h1 className="flex items-center gap-1.5 text-base font-extrabold text-ink">
                  <Megaphone className="h-4 w-4 text-saffron-cta shrink-0" />
                  <span className="truncate">
                    {coupon.ambassadorName || user.displayName || "Brand Ambassador"}
                  </span>
                </h1>
                <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={refreshing}
                onClick={() => void handleRefresh()}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                {t({ mr: "रिफ्रेश", semi: "Refresh", en: "Refresh" })}
              </Button>
            </div>

            {/* Coupon Code & Share Card */}
            <Card className="border-brand-action/40 bg-brand-soft/50 shadow-none">
              <CardContent className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-brand">
                    {t({
                      mr: "तुमचा खास रेफरल कोड",
                      semi: "Your Dedicated Code",
                      en: "Your Dedicated Code",
                    })}
                  </span>
                  <Badge variant={coupon.active ? "success" : "outline"} className="text-[10px]">
                    {coupon.active ? "Active" : "Paused"}
                  </Badge>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl border border-blue-200 bg-white px-3.5 py-2.5">
                  <span className="font-mono text-xl font-extrabold tracking-wider text-ink">
                    {coupon.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(coupon.code, "code")}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-brand-action px-3 text-xs font-semibold text-white hover:bg-brand cursor-pointer"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <p className="text-[11px] font-medium text-ink-muted tabular-nums">
                  {t({
                    mr: `मित्रास ₹${coupon.discountRupees} सूट • प्रत्येक यशस्वी विक्रीवर तुम्हाला ₹${coupon.commissionRupees} कमिशन`,
                    semi: `Friend gets ₹${coupon.discountRupees} Off • प्रत्येक successful sale वर तुम्हाला ₹${coupon.commissionRupees}`,
                    en: `Your friend saves ₹${coupon.discountRupees} • You earn ₹${coupon.commissionRupees} per successful sale`,
                  })}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t({ mr: "WhatsApp शेअर", semi: "Share WhatsApp", en: "WhatsApp Share" })}
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopy(shareUrl, "link")}
                    className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 text-xs font-bold text-ink hover:bg-slate-50 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-600" />
                        Link Copied
                      </>
                    ) : (
                      <>
                        <Link2 className="h-4 w-4 text-brand" />
                        {t({ mr: "लिंक कॉपी", semi: "Copy Link", en: "Copy Link" })}
                      </>
                    )}
                  </button>
                </div>
              </CardContent>
            </Card>

            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 gap-2.5">
              <Card className="border-border shadow-none">
                <CardContent className="p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-ink-muted">
                    <TrendingUp className="h-3.5 w-3.5 text-brand" />
                    {t({ mr: "एकूण विक्री", semi: "Total Sales", en: "Total Sales" })}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-ink tabular-nums">
                    {coupon.totalRedemptions}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-none">
                <CardContent className="p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-ink-muted">
                    <BadgeIndianRupee className="h-3.5 w-3.5 text-emerald-600" />
                    {t({ mr: "एकूण कमाई", semi: "Total Earned", en: "Total Earned" })}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-ink tabular-nums">
                    ₹{coupon.totalCommissionRupees}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border shadow-none">
                <CardContent className="p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-ink-muted">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {t({ mr: "मिळालेले पैसे", semi: "Paid Out", en: "Paid Out" })}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-emerald-700 tabular-nums">
                    ₹{coupon.paidCommissionRupees}
                  </p>
                </CardContent>
              </Card>

              <Card className="border-orange-200 bg-saffron-soft/60 shadow-none">
                <CardContent className="p-3.5">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-saffron-hover">
                    <Clock className="h-3.5 w-3.5" />
                    {t({ mr: "बाकी पेमेंट", semi: "Pending Payout", en: "Pending Payout" })}
                  </p>
                  <p className="mt-1 text-2xl font-extrabold text-saffron-hover tabular-nums">
                    ₹{coupon.pendingCommissionRupees}
                  </p>
                </CardContent>
              </Card>
            </div>

            <p className="rounded-xl border border-border bg-canvas px-3 py-2 text-[11px] leading-relaxed text-ink-muted">
              {t({
                mr: coupon.ambassadorPhone
                  ? `बाकी कमिशन Spardha3D टीमकडून तुमच्या नोंदणीकृत नंबरवर (${coupon.ambassadorPhone}) PhonePe / GPay ने मॅन्युअली पाठवले जाईल.`
                  : "बाकी कमिशन Spardha3D टीमकडून PhonePe / GPay ने मॅन्युअली पाठवले जाईल.",
                semi: coupon.ambassadorPhone
                  ? `Pending payout तुमच्या registered number वर (${coupon.ambassadorPhone}) PhonePe / GPay ने manually पाठवले जाईल.`
                  : "Pending payout Spardha3D टीमकडून PhonePe / GPay ने manually पाठवले जाईल.",
                en: coupon.ambassadorPhone
                  ? `Pending payouts are sent manually via PhonePe / GPay to your registered number (${coupon.ambassadorPhone}).`
                  : "Pending payouts are sent manually via PhonePe / GPay by the Spardha3D team.",
              })}
            </p>

            {/* Recent Referral Sales (privacy-safe) */}
            <Card className="border-border shadow-none">
              <CardContent className="space-y-2 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink tabular-nums">
                  {t({
                    mr: `रेफरल विक्री इतिहास (${data.sales?.length ?? 0})`,
                    semi: `Referral Sales (${data.sales?.length ?? 0})`,
                    en: `Referral Sales (${data.sales?.length ?? 0})`,
                  })}
                </h2>
                {!data.sales || data.sales.length === 0 ? (
                  <p className="text-xs text-ink-muted">
                    {t({
                      mr: "अजून कोणतीही विक्री नोंदली गेलेली नाही. वरचा कोड मित्रांना शेअर करा!",
                      semi: "अजून कोणतीही sale झालेली नाही. तुमचा code मित्रांसोबत शेअर करा!",
                      en: "No referral sales yet. Share your code with friends to start earning!",
                    })}
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {data.sales.map((s) => (
                      <div
                        key={s.orderId}
                        className="flex items-center justify-between gap-2 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-ink">{s.studentLabel}</p>
                          <p className="text-[10px] text-ink-muted">{formatDate(s.createdAtMs)}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2">
                          <Badge
                            variant={s.status === "captured" ? "success" : "outline"}
                            className="text-[10px]"
                          >
                            {s.status === "captured" ? "Completed" : "Refunded"}
                          </Badge>
                          <span
                            className={`font-extrabold tabular-nums ${
                              s.status === "captured" ? "text-emerald-700" : "text-ink-muted line-through"
                            }`}
                          >
                            {s.status === "captured" ? `+₹${s.commissionRupees}` : "₹0"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Manual Payout History */}
            <Card className="border-border shadow-none">
              <CardContent className="space-y-2 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink tabular-nums">
                  {t({
                    mr: `पेमेंट मिळाल्याचा इतिहास (${data.payouts?.length ?? 0})`,
                    semi: `Payout History (${data.payouts?.length ?? 0})`,
                    en: `Payout History (${data.payouts?.length ?? 0})`,
                  })}
                </h2>
                {!data.payouts || data.payouts.length === 0 ? (
                  <p className="text-xs text-ink-muted">
                    {t({
                      mr: "अजून कोणतेही payout पाठवलेले नाही.",
                      semi: "अजून कोणतेही payout recorded नाही.",
                      en: "No payouts recorded yet.",
                    })}
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {data.payouts.map((p) => (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-2 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-ink">{formatDate(p.paidAtMs)}</p>
                          {p.note && (
                            <p className="truncate text-[10px] text-ink-muted">{p.note}</p>
                          )}
                        </div>
                        <span className="shrink-0 font-extrabold text-emerald-700 tabular-nums">
                          ₹{p.amountRupees}
                        </span>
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
