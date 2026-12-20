"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  Bug,
  CheckCircle2,
  CreditCard,
  FileWarning,
  Lightbulb,
  Loader2,
  Mail,
  MessageCircle,
  MessageSquareWarning,
  Send,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { SITE_CONFIG } from "@/lib/site-config";

type FeedbackCategory = "bug" | "content" | "payment" | "suggestion" | "complaint";

interface StudentTicket {
  id: string;
  category: string;
  message: string;
  page: string;
  status: string;
  adminNote: string;
  createdAtMs: number | null;
  resolvedAtMs: number | null;
}

const CATEGORIES: {
  id: FeedbackCategory;
  icon: typeof Bug;
  label: { mr: string; semi: string; en: string };
}[] = [
  {
    id: "content",
    icon: FileWarning,
    label: { mr: "चुकीचे उत्तर", semi: "Wrong Answer", en: "Wrong Answer" },
  },
  {
    id: "bug",
    icon: Bug,
    label: { mr: "तांत्रिक बग", semi: "App Bug", en: "App Bug" },
  },
  {
    id: "suggestion",
    icon: Lightbulb,
    label: { mr: "सुधारणा / सूचना", semi: "Suggestion", en: "Suggestion" },
  },
  {
    id: "complaint",
    icon: MessageSquareWarning,
    label: { mr: "तक्रार", semi: "Complaint", en: "Complaint" },
  },
  {
    id: "payment",
    icon: CreditCard,
    label: { mr: "पेमेंट मदत", semi: "Payment Issue", en: "Payment Issue" },
  },
];

function formatDate(ms: number | null): string {
  if (!ms) return "—";
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(ms));
  } catch {
    return "—";
  }
}

export default function FeedbackPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { user, authReady, isAdmin, getIdToken } = useAuth();

  const isProMember = stage === "paid_pro" || isAdmin;

  const [category, setCategory] = useState<FeedbackCategory>("content");
  const [pageRef, setPageRef] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [tickets, setTickets] = useState<StudentTicket[]>([]);

  const loadTickets = useCallback(async () => {
    const token = await getIdToken();
    if (!token) return;
    const res = await fetch("/api/feedback", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const json = (await res.json()) as { tickets?: StudentTicket[] };
    setTickets(json.tickets ?? []);
  }, [getIdToken]);

  useEffect(() => {
    if (!authReady || !user || !isProMember) return;
    let cancelled = false;
    void getIdToken()
      .then((token) => {
        if (!token) return null;
        return fetch("/api/feedback", {
          headers: { Authorization: `Bearer ${token}` },
        }).then((r) => (r.ok ? r.json() : null));
      })
      .then((json: { tickets?: StudentTicket[] } | null) => {
        if (!cancelled && json?.tickets) {
          setTickets(json.tickets);
        }
      })
      .catch(() => {
        // Non-blocking history fetch.
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user, isProMember, getIdToken]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanMsg = message.trim();
    if (cleanMsg.length < 10) {
      setSubmitError(
        t({
          mr: "कृपया किमान १० अक्षरांत तुमची समस्या किंवा सूचना लिहा.",
          semi: "कृपया किमान 10 अक्षरांत feedback / समस्या लिहा.",
          en: "Please write at least 10 characters describing your feedback or issue.",
        }),
      );
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    setSubmitSuccess(false);
    try {
      const token = await getIdToken();
      if (!token) throw new Error("Please sign in again.");
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          category,
          message: cleanMsg,
          page: pageRef.trim(),
          website,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) throw new Error(json.error ?? "Failed to submit feedback.");
      setMessage("");
      setPageRef("");
      setSubmitSuccess(true);
      await loadTickets();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Failed to submit feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppShell
      title={t({
        mr: "फीडबॅक व तक्रार",
        semi: "Feedback & Complaints",
        en: "Feedback & Complaints",
      })}
      backHref="/profile"
    >
      <div className="space-y-4 p-4">
        {!authReady ? (
          <div className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-white p-6 text-sm text-ink-muted">
            <Loader2 className="h-4 w-4 animate-spin text-brand-action" />
            Checking account…
          </div>
        ) : !user || !isProMember ? (
          <Card className="border-border bg-white shadow-none">
            <CardContent className="space-y-3.5 p-5 text-center">
              <ShieldCheck className="mx-auto h-9 w-9 text-brand-action" />
              <h1 className="text-base font-extrabold text-ink">
                {t({
                  mr: "प्राधान्य फीडबॅक व तक्रार कक्ष (Pro सदस्यांसाठी)",
                  semi: "Priority Feedback (Pro Members Only)",
                  en: "Priority Feedback (Pro Members Only)",
                })}
              </h1>
              <p className="text-xs leading-relaxed text-ink-muted">
                {!user
                  ? t({
                      mr: "इन-अ‍ॅप फीडबॅक व तक्रार नोंदवण्यासाठी कृपया तुमच्या Spardha3D Pro खात्याने लॉगिन करा.",
                      semi: "In-app feedback / complaint साठी कृपया Spardha3D Pro account ने login करा.",
                      en: "Sign in with your Spardha3D Pro account to submit priority in-app feedback or complaints.",
                    })
                  : t({
                      mr: "स्पॅम टाळण्यासाठी इन-अ‍ॅप तक्रार व फीडबॅक सुविधा फक्त सक्रिय Spardha3D Pro सदस्यांसाठी उपलब्ध आहे.",
                      semi: "Spam टाळण्यासाठी in-app feedback / complaint फक्त active Spardha3D Pro members साठी आहे.",
                      en: "To prevent spam, priority in-app feedback and complaints are available exclusively to active Spardha3D Pro subscribers.",
                    })}
              </p>

              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {!user ? (
                  <Link
                    href="/login?next=/feedback"
                    className="inline-flex min-h-9 items-center justify-center rounded-lg bg-brand-action px-4 text-xs font-semibold text-white hover:bg-brand"
                  >
                    {t({ mr: "लॉगिन करा", semi: "Sign In", en: "Sign In" })}
                  </Link>
                ) : (
                  <Link
                    href="/upgrade"
                    className="inline-flex min-h-9 items-center justify-center rounded-lg bg-saffron-cta px-4 text-xs font-semibold text-white hover:bg-saffron-hover"
                  >
                    {t({ mr: "Pro Pass घ्या", semi: "Unlock Pro Pass", en: "Unlock Pro Pass" })}
                  </Link>
                )}
              </div>

              <div className="border-t border-border pt-3 text-[11px] text-ink-muted space-y-2">
                <p>
                  {t({
                    mr: "पेमेंट करताना अडचण आल्यास थेट संपर्क साधा:",
                    semi: "Payment किंवा urgent मदतीसाठी थेट संपर्क साधा:",
                    en: "Need urgent help or stuck during payment? Reach us directly:",
                  })}
                </p>
                <div className="flex flex-wrap justify-center gap-3 font-semibold">
                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-700 hover:underline"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="inline-flex items-center gap-1 text-brand hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {SITE_CONFIG.supportEmail}
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Submit Form */}
            <Card className="border-border bg-white shadow-none">
              <CardContent className="space-y-4 p-4">
                <div className="space-y-1">
                  <h1 className="text-base font-extrabold text-ink">
                    {t({
                      mr: "तुमचा फीडबॅक किंवा तक्रार पाठवा",
                      semi: "Submit Feedback or Complaint",
                      en: "Submit Feedback or Complaint",
                    })}
                  </h1>
                  <p className="text-xs text-ink-muted">
                    {t({
                      mr: "कोणत्याही प्रश्नातील चूक, बग किंवा नवीन सूचना थेट टीमपर्यंत पोहोचेल.",
                      semi: "कोणत्याही प्रश्नातील चूक, bug किंवा suggestion थेट आमच्या टीमपर्यंत पोहोचेल.",
                      en: "Report a wrong answer, bug, or suggestion directly to the Spardha3D team.",
                    })}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  {/* Category Pills */}
                  <div className="space-y-1.5">
                    <span className="block text-[11px] font-bold text-ink">
                      {t({ mr: "प्रकार निवडा", semi: "Category", en: "Category" })}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const selected = category === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setCategory(cat.id)}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer touch-manipulation ${
                              selected
                                ? "border-brand-action bg-brand-soft text-brand"
                                : "border-border bg-white text-ink-muted hover:bg-slate-50"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            {t(cat.label)}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Optional chapter / page */}
                  <div className="space-y-1">
                    <label
                      htmlFor="feedback-page"
                      className="block text-[11px] font-bold text-ink"
                    >
                      {t({
                        mr: "प्रकरण / पेपर नाव (पर्यायी)",
                        semi: "Chapter / Paper Name (optional)",
                        en: "Chapter / Paper Name (optional)",
                      })}
                    </label>
                    <input
                      id="feedback-page"
                      type="text"
                      maxLength={120}
                      value={pageRef}
                      onChange={(e) => setPageRef(e.target.value)}
                      placeholder={t({
                        mr: "उदा. शेकडेवारी / पोलीस भरती २०२६ पुणे",
                        semi: "e.g. Percentage / Police 2026 Pune Q12",
                        en: "e.g. Percentage / Police 2026 Pune Q12",
                      })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-ink focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20"
                    />
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label
                      htmlFor="feedback-message"
                      className="block text-[11px] font-bold text-ink"
                    >
                      {t({
                        mr: "तपशील लिहा",
                        semi: "Details",
                        en: "Details",
                      })}
                    </label>
                    <textarea
                      id="feedback-message"
                      required
                      rows={4}
                      maxLength={1000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t({
                        mr: "समस्या किंवा सूचना स्पष्टपणे लिहा…",
                        semi: "तुमची समस्या किंवा सूचना येथे लिहा…",
                        en: "Describe the issue, wrong answer, or suggestion clearly…",
                      })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-ink focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20"
                    />
                    <p className="text-right text-[10px] text-ink-muted tabular-nums">
                      {message.length}/1000
                    </p>
                  </div>

                  {/* Hidden honeypot for spam bots */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="hidden"
                    aria-hidden="true"
                  />

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                    >
                      {submitError}
                    </p>
                  )}

                  {submitSuccess && (
                    <div
                      role="status"
                      className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                      {t({
                        mr: "धन्यवाद! तुमचा फीडबॅक टीमकडे यशस्वीरित्या पोहोचला.",
                        semi: "धन्यवाद! तुमचा feedback टीमकडे यशस्वीरित्या पाठवला गेला.",
                        en: "Thank you! Your ticket has been submitted to the Spardha3D team.",
                      })}
                    </div>
                  )}

                  <Button type="submit" variant="default" className="w-full" disabled={submitting}>
                    {submitting ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    {submitting
                      ? t({ mr: "पाठवत आहे…", semi: "Submitting…", en: "Submitting…" })
                      : t({ mr: "फीडबॅक पाठवा", semi: "Submit Feedback", en: "Submit Feedback" })}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Student's own ticket history */}
            <Card className="border-border bg-white shadow-none">
              <CardContent className="space-y-2 p-4">
                <h2 className="text-xs font-bold uppercase tracking-wide text-ink tabular-nums">
                  {t({
                    mr: `तुमचे पाठवलेले टिकट (${tickets.length})`,
                    semi: `Your Tickets (${tickets.length})`,
                    en: `Your Submitted Tickets (${tickets.length})`,
                  })}
                </h2>
                {tickets.length === 0 ? (
                  <p className="text-xs text-ink-muted">
                    {t({
                      mr: "तुम्ही अजून कोणताही फीडबॅक पाठवलेला नाही.",
                      semi: "अजून कोणताही feedback पाठवलेला नाही.",
                      en: "You have not submitted any tickets yet.",
                    })}
                  </p>
                ) : (
                  <div className="divide-y divide-border">
                    {tickets.map((tk) => (
                      <div key={tk.id} className="space-y-1 py-2.5 text-xs">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold capitalize text-ink">{tk.category}</span>
                            {tk.page && (
                              <span className="truncate text-[10px] text-ink-muted">
                                • {tk.page}
                              </span>
                            )}
                          </div>
                          <Badge
                            variant={tk.status === "resolved" ? "success" : "outline"}
                            className="text-[10px]"
                          >
                            {tk.status === "resolved" ? "Resolved" : "Open"}
                          </Badge>
                        </div>
                        <p className="text-xs leading-relaxed text-ink">{tk.message}</p>
                        {tk.adminNote && (
                          <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-medium text-emerald-900 border border-emerald-200">
                            Team reply: {tk.adminNote}
                          </p>
                        )}
                        <p className="text-[10px] text-ink-muted">{formatDate(tk.createdAtMs)}</p>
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
