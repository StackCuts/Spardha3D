"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  CloudOff,
  Crown,
  Download,
  Edit3,
  Flame,
  Info,
  Loader2,
  LogIn,
  LogOut,
  MapPin,
  Megaphone,
  MessageSquareText,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Trophy,
  UserCircle2,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { useDemoState } from "@/lib/demo-state";
import { useAuth } from "@/lib/auth-context";
import { useProgressSync } from "@/lib/progress-sync";
import { useLanguage } from "@/lib/i18n";
import { LIVE_MODULES_TOTAL, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";

const DISTRICTS = [
  "Maharashtra",
  "Pune",
  "Satara",
  "Nashik",
  "Kolhapur",
  "Chh. Sambhajinagar",
  "Nagpur",
  "Solapur",
  "Ahilyanagar",
  "Thane",
  "Sangli",
  "Amravati",
  "Jalgaon",
  "Other Maharashtra",
];

function getAsciiInitial(name: string): string | null {
  const trimmed = name.trim();
  if (!trimmed) return null;
  const ch = trimmed[0];
  return /^[A-Za-z]$/.test(ch) ? ch.toUpperCase() : null;
}

export default function ProfilePage() {
  const { t, lang } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, profile, setProfile } = useDemoState();
  const { user, authReady, isAdmin, signOut, saveProfile, getIdToken } = useAuth();
  const { syncStatus, lastSyncedAt, syncNow } = useProgressSync();
  const {
    totalXP,
    streakCount,
    completedTotal,
    quizCorrectTotal,
    rank,
    badges,
    resetProgress,
  } = useProgress();

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftPhone, setDraftPhone] = useState(profile.phone ?? "");
  const [draftDistrict, setDraftDistrict] = useState(profile.district || "Maharashtra");
  const [editError, setEditError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [cloudError, setCloudError] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [ambassadorSummary, setAmbassadorSummary] = useState<{
    code: string;
    pendingCommissionRupees: number;
  } | null>(null);

  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;
    void getIdToken()
      .then((token) => {
        if (!token) return null;
        return fetch("/api/ambassador/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        }).then((r) => (r.ok ? r.json() : null));
      })
      .then((json: { isAmbassador?: boolean; coupon?: { code: string; pendingCommissionRupees: number } } | null) => {
        if (!cancelled && json?.isAmbassador && json.coupon) {
          setAmbassadorSummary({
            code: json.coupon.code,
            pendingCommissionRupees: json.coupon.pendingCommissionRupees,
          });
        } else if (!cancelled) {
          setAmbassadorSummary(null);
        }
      })
      .catch(() => {
        // Silent — normal students never see any Ambassador UI.
      });
    return () => {
      cancelled = true;
    };
  }, [authReady, user, getIdToken]);
  const [signOutError, setSignOutError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const proActive = stage === "paid_pro" || isAdmin;
  const avatarSeed = profile.name.trim() || user?.displayName?.trim() || "";
  const avatarInitial = getAsciiInitial(avatarSeed);
  const displayName =
    avatarSeed || t({ mr: "स्पर्धक मित्र", semi: "Aspirant", en: "Aspirant" });
  const districtLabel =
    !profile.district || profile.district === "Maharashtra"
      ? t({ mr: "महाराष्ट्र", semi: "Maharashtra", en: "Maharashtra" })
      : profile.district;

  const openEditor = () => {
    setDraftName(profile.name);
    setDraftPhone(profile.phone ?? "");
    const normalizedDistrict =
      profile.district === "Ahmednagar"
        ? "Ahilyanagar"
        : profile.district || "Maharashtra";
    setDraftDistrict(normalizedDistrict);
    setEditError(null);
    setCloudError(false);
    setEditing(true);
  };

  const closeEditor = () => {
    if (saving) return;
    setEditError(null);
    setEditing(false);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;

    const trimmedName = draftName.trim();
    if (!trimmedName) {
      setEditError(
        t({
          mr: "कृपया तुमचे नाव टाका.",
          semi: "कृपया Name टाका.",
          en: "Please enter your name.",
        }),
      );
      return;
    }

    const rawPhoneInput = draftPhone.trim();
    const digits = rawPhoneInput.replace(/\D/g, "");
    const cleanPhone =
      digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

    if (rawPhoneInput.length > 0 && cleanPhone.length !== 10) {
      setEditError(
        t({
          mr: "कृपया १० अंकी वैध मोबाईल नंबर टाका.",
          semi: "कृपया 10-digit वैध Mobile Number टाका.",
          en: "Please enter a valid 10-digit mobile number.",
        }),
      );
      return;
    }

    setEditError(null);
    setCloudError(false);
    setSaving(true);
    const next = {
      ...profile,
      name: trimmedName,
      phone: cleanPhone.slice(0, 20),
      district: draftDistrict || "Maharashtra",
    };
    setProfile(next);

    try {
      if (user) {
        await saveProfile({ ...next, lang });
      }
      setEditing(false);
    } catch {
      setCloudError(true);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    setSignOutError(false);
    setSigningOut(true);
    try {
      await signOut();
    } catch {
      setSignOutError(true);
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <AppShell
      title={t({ mr: "अभ्यास नोंदवही (प्रोफाइल)", semi: "Study Passbook", en: "Study Passbook" })}
    >
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">
        {/* Account & Student Passbook Card */}
        <Card className="relative overflow-hidden border-book-edge bg-book-paper shadow-none">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-10 w-3"
          />
          <CardContent className="space-y-3 p-4 pl-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] text-white">
                  {avatarInitial ? (
                    <span className="text-lg font-extrabold">{avatarInitial}</span>
                  ) : (
                    <UserCircle2 className="h-7 w-7" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h1 className="truncate text-base font-extrabold text-ink">
                      {displayName}
                    </h1>
                    {authReady &&
                      (isAdmin ? (
                        <Badge variant="success" className="text-[10px]">
                          {t({ mr: "अ‍ॅडमिन", semi: "Admin", en: "Admin" })}
                        </Badge>
                      ) : stage === "paid_pro" ? (
                        <Badge variant="success" className="text-[10px]">
                          {t({ mr: "PRO सक्रिय", semi: "PRO Active", en: "PRO Active" })}
                        </Badge>
                      ) : user ? (
                        <Badge
                          variant="outline"
                          className="border-blue-200 bg-brand-soft text-[10px] text-brand"
                        >
                          {t({ mr: "मोफत स्टार्टर", semi: "Free Starter", en: "Free Starter" })}
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] text-slate-600">
                          {t({ mr: "गेस्ट", semi: "Guest", en: "Guest" })}
                        </Badge>
                      ))}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-600">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {districtLabel} •{" "}
                      {t({
                        mr: "पोलीस / तलाठी / MPSC",
                        semi: "Police / Talathi / MPSC",
                        en: "Police / Talathi / MPSC",
                      })}
                      {profile.phone ? (
                        <span className="tabular-nums"> • {profile.phone}</span>
                      ) : null}
                    </span>
                  </p>
                </div>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={openEditor}
                  aria-label={t({
                    mr: "प्रोफाइल माहिती बदला",
                    semi: "Edit profile",
                    en: "Edit profile",
                  })}
                  className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-slate-100 touch-manipulation"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  {t({ mr: "बदला", semi: "Edit", en: "Edit" })}
                </button>
              )}
            </div>

            {cloudError && !editing && (
              <p
                role="status"
                className="flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                {t({
                  mr: "डिव्हाइसवर सेव्ह झाले; क्लाउड सिंक प्रलंबित आहे.",
                  semi: "Device वर save झाले; cloud sync pending आहे.",
                  en: "Saved on this device; cloud sync is pending.",
                })}
              </p>
            )}

            {editing && (
              <form
                onSubmit={handleSaveProfile}
                className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3"
              >
                <div className="space-y-1">
                  <label
                    htmlFor="profile-name"
                    className="block text-xs font-bold text-slate-700"
                  >
                    {t({ mr: "पूर्ण नाव", semi: "Full Name", en: "Full Name" })}
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder={t({
                      mr: "उदा. राहुल पाटील",
                      semi: "तुमचे Full Name",
                      en: "Your full name",
                    })}
                    disabled={saving}
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-ink focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="profile-phone"
                    className="block text-xs font-bold text-slate-700"
                  >
                    {t({
                      mr: "मोबाईल नंबर (ऐच्छिक)",
                      semi: "Mobile Number (Optional)",
                      en: "Mobile Number (Optional)",
                    })}
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    inputMode="numeric"
                    value={draftPhone}
                    onChange={(e) => setDraftPhone(e.target.value)}
                    placeholder={t({
                      mr: "१० अंकी मोबाईल नंबर",
                      semi: "10-digit Mobile Number",
                      en: "10-digit mobile number",
                    })}
                    disabled={saving}
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base tabular-nums text-ink focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="profile-district"
                    className="block text-xs font-bold text-slate-700"
                  >
                    {t({ mr: "जिल्हा", semi: "District", en: "District" })}
                  </label>
                  <select
                    id="profile-district"
                    value={draftDistrict}
                    onChange={(e) => setDraftDistrict(e.target.value)}
                    disabled={saving}
                    className="min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-base text-ink focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-blue-700/20 sm:text-sm"
                  >
                    {DISTRICTS.map((d) => (
                      <option key={d} value={d}>
                        {d === "Maharashtra"
                          ? t({ mr: "महाराष्ट्र", semi: "Maharashtra", en: "Maharashtra" })
                          : d}
                      </option>
                    ))}
                  </select>
                </div>

                {editError && (
                  <p role="alert" className="text-xs font-semibold text-red-700">
                    {editError}
                  </p>
                )}

                <div className="flex gap-2 pt-0.5">
                  <Button type="submit" size="sm" disabled={saving}>
                    {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    {saving
                      ? t({ mr: "सेव्ह होत आहे…", semi: "Saving…", en: "Saving…" })
                      : t({ mr: "सेव्ह करा", semi: "Save", en: "Save" })}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={saving}
                    onClick={closeEditor}
                  >
                    {t({ mr: "रद्द करा", semi: "Cancel", en: "Cancel" })}
                  </Button>
                </div>
              </form>
            )}

            {authReady && (
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                  <p className="min-w-0 truncate text-xs font-medium text-slate-600">
                    {user
                      ? user.email ??
                        t({ mr: "Google खाते", semi: "Google account", en: "Google account" })
                      : t({
                          mr: "गेस्ट मोड — लॉगिन करून प्रगती सुरक्षित ठेवा",
                          semi: "Guest mode — Sign in करून प्रगती सुरक्षित ठेवा",
                          en: "Guest mode — sign in to save your progress",
                        })}
                  </p>
                  {user ? (
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={signingOut}
                      className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-60 touch-manipulation"
                    >
                      {signingOut ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <LogOut className="h-3.5 w-3.5" />
                      )}
                      {signingOut
                        ? t({ mr: "साइन आउट…", semi: "Signing out…", en: "Signing out…" })
                        : t({ mr: "साइन आउट", semi: "Sign out", en: "Sign out" })}
                    </button>
                  ) : (
                    <Link
                      href="/login"
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl bg-brand-action px-3 text-xs font-bold text-white transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-brand touch-manipulation"
                    >
                      <LogIn className="h-3.5 w-3.5" />
                      {t({ mr: "लॉगिन", semi: "Sign In", en: "Sign In" })}
                    </Link>
                  )}
                </div>
                {signOutError && (
                  <p role="alert" className="px-1 text-xs font-semibold text-red-700">
                    {t({
                      mr: "साइन आउट होऊ शकले नाही. पुन्हा प्रयत्न करा.",
                      semi: "Sign out झाले नाही. पुन्हा प्रयत्न करा.",
                      en: "Could not sign out. Please try again.",
                    })}
                  </p>
                )}
              </div>
            )}

            {isAdmin && (
              <Link
                href="/admin"
                className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 text-xs font-semibold text-ink transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-slate-50 touch-manipulation"
              >
                <ShieldCheck className="h-4 w-4 text-emerald-700" />
                {t({
                  mr: "Spardha3D अ‍ॅडमिन कन्सोल उघडा",
                  semi: "Open Spardha3D Admin Console",
                  en: "Open Spardha3D Admin Console",
                })}
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Stats & Badges Card */}
        <Card className="border-book-edge bg-book-paper shadow-none">
          <CardContent className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Trophy className="h-4 w-4 shrink-0 text-amber-600" />
                <span className="truncate text-xs font-extrabold text-ink">
                  {t({ mr: "लेव्हल", semi: "Level", en: "Level" })}{" "}
                  <span className="tabular-nums">{rank.level}</span> • {t(rank.title)}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-amber-900">
                <Flame className="h-3 w-3" /> {streakCount}
                {t({ mr: " दि.", semi: "d", en: "d" })}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold tabular-nums text-ink">{totalXP}</p>
                <p className="text-[11px] text-slate-600">
                  {t({ mr: "एकूण XP", semi: "Total XP", en: "Total XP" })}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold tabular-nums text-ink">
                  {completedTotal}/{LIVE_MODULES_TOTAL}
                </p>
                <p className="text-[11px] text-slate-600">
                  {t({ mr: "मॉड्यूल्स", semi: "Modules", en: "Modules" })}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold tabular-nums text-ink">
                  {quizCorrectTotal}
                </p>
                <p className="text-[11px] text-slate-600">
                  {t({ mr: "बरोबर MCQs", semi: "MCQs Solved", en: "MCQs Solved" })}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`rounded-xl border p-2 text-center text-[11px] leading-tight ${
                    b.unlocked
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <div className="text-base">{b.emoji}</div>
                  <p className="mt-0.5 line-clamp-2 break-words font-bold">{t(b.title)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Language, Install, Cloud Sync & Reset */}
        <Card className="border-book-edge bg-book-paper shadow-none">
          <CardContent className="space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">
                {t({ mr: "भाषा निवडा", semi: "App Language", en: "App Language" })}
              </span>
              <LanguageSwitcher compact />
            </div>

            {!isStandalone && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => void promptInstall()}
                className="min-h-10 w-full"
              >
                <Download className="h-4 w-4" />
                {t({
                  mr: "स्पर्धा 3D अ‍ॅप इन्स्टॉल करा",
                  semi: "Spardha3D App Install करा",
                  en: "Install Spardha3D App",
                })}
              </Button>
            )}

            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
              <div className="flex min-w-0 items-center gap-2 font-semibold text-slate-700">
                {syncStatus === "synced" ? (
                  <Cloud className="h-4 w-4 shrink-0 text-emerald-700" />
                ) : syncStatus === "error" ? (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-700" />
                ) : (
                  <CloudOff className="h-4 w-4 shrink-0 text-slate-400" />
                )}
                <div className="min-w-0">
                  <span className="block truncate">
                    {t({
                      mr: "क्लाउड प्रगती सिंक",
                      semi: "Cloud Progress Sync",
                      en: "Cloud Progress Sync",
                    })}
                  </span>
                  {syncStatus === "synced" && lastSyncedAt && (
                    <span className="block text-[11px] font-normal text-slate-500">
                      {t({
                        mr: "Firestore मध्ये ऑटो-सेव्ह",
                        semi: "Firestore वर auto-saved",
                        en: "Auto-saved to Firestore",
                      })}
                    </span>
                  )}
                  {syncStatus === "offline" && (
                    <span className="block text-[11px] font-normal text-amber-700">
                      {t({
                        mr: "इंटरनेट जोडताच सिंक होईल",
                        semi: "Online आल्यावर sync होईल",
                        en: "Will sync when back online",
                      })}
                    </span>
                  )}
                  {syncStatus === "error" && (
                    <span className="block text-[11px] font-normal text-red-700">
                      {t({
                        mr: "सिंक अयशस्वी झाले",
                        semi: "Sync failed झाले",
                        en: "Sync failed — try again",
                      })}
                    </span>
                  )}
                </div>
              </div>

              {syncStatus === "guest" ? (
                <Link href="/login" className="shrink-0">
                  <Badge
                    variant="outline"
                    className="min-h-8 border-blue-200 bg-brand-soft px-3 text-[11px] text-brand"
                  >
                    {t({
                      mr: "लॉगिन करून सिंक करा",
                      semi: "Sign in to Sync",
                      en: "Sign in to Sync",
                    })}
                  </Badge>
                </Link>
              ) : syncStatus === "syncing" ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border border-blue-200 bg-brand-soft px-3 text-[11px] font-bold text-brand opacity-80"
                >
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                  {t({ mr: "सिंक होत आहे…", semi: "Syncing…", en: "Syncing…" })}
                </button>
              ) : syncStatus === "synced" ? (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 text-[11px] font-bold text-emerald-700 transition-transform duration-150 ease-out active:scale-[0.97] touch-manipulation"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {t({ mr: "सिंक झाले", semi: "Synced", en: "Synced" })}
                </button>
              ) : syncStatus === "offline" ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 text-[11px] font-bold text-amber-800"
                >
                  <CloudOff className="h-3.5 w-3.5" />
                  {t({ mr: "ऑफलाइन", semi: "Offline", en: "Offline" })}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 text-[11px] font-bold text-red-700 transition-transform duration-150 ease-out active:scale-[0.97] touch-manipulation"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  {t({ mr: "पुन्हा सिंक", semi: "Retry", en: "Retry" })}
                </button>
              )}
            </div>

            <div className="border-t border-slate-100 pt-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-slate-600">
                    {user
                      ? t({
                          mr: "स्थानिक व क्लाउड प्रगती",
                          semi: "Device & Cloud Progress",
                          en: "Device & Cloud Progress",
                        })
                      : t({
                          mr: "स्थानिक प्रगती",
                          semi: "Local Progress",
                          en: "Local Progress",
                        })}
                  </span>
                  {confirmReset && (
                    <span className="mt-0.5 block text-[11px] text-red-700">
                      {user
                        ? t({
                            mr: "डिव्हाइस व Firestore वरील तुमची सर्व प्रगती कायमची रीसेट होईल.",
                            semi: "डिव्हाइस आणि Firestore वरील सर्व progress कायमचे reset होईल.",
                            en: "This permanently clears your progress on this device and in the cloud.",
                          })
                        : t({
                            mr: "या डिव्हाइसवरील तुमची सर्व प्रगती कायमची रीसेट होईल.",
                            semi: "या डिव्हाइसवरील सर्व progress कायमचे reset होईल.",
                            en: "This permanently clears your progress on this device.",
                          })}
                    </span>
                  )}
                </div>

                {confirmReset ? (
                  <div className="flex shrink-0 gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      className="bg-red-700 text-white hover:bg-red-800"
                      onClick={() => {
                        resetProgress();
                        setConfirmReset(false);
                      }}
                    >
                      {t({
                        mr: "रीसेट नक्की करा",
                        semi: "Confirm Reset",
                        en: "Confirm Reset",
                      })}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setConfirmReset(false)}
                    >
                      {t({ mr: "रद्द करा", semi: "Cancel", en: "Cancel" })}
                    </Button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex min-h-9 w-fit cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700 touch-manipulation"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {t({ mr: "रीसेट", semi: "Reset", en: "Reset" })}
                  </button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan Status Card */}
        {proActive ? (
          <Card className="border-emerald-200 bg-emerald-50/70">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5">
                {isAdmin ? (
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                ) : (
                  <Crown className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-emerald-950">
                    {isAdmin
                      ? t({
                          mr: "अ‍ॅडमिन अ‍ॅक्सेस सक्रिय",
                          semi: "Admin Access Active",
                          en: "Admin Access Active",
                        })
                      : t({
                          mr: "Spardha3D Pass सक्रिय",
                          semi: "Spardha3D Pass Active",
                          en: "Spardha3D Pass Active",
                        })}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-emerald-800">
                    {isAdmin
                      ? t({
                          mr: "सर्व २४ प्रकरणे व १२ PYQ पेपर्स अनलॉक आहेत.",
                          semi: "सर्व 24 chapters व 12 PYQ papers unlocked आहेत.",
                          en: "All 24 chapters and 12 PYQ papers are unlocked.",
                        })
                      : t({
                          mr: `${PRICING_CONFIG.validityDays} दिवस अनलिमिटेड अ‍ॅक्सेस • सर्व २४ प्रकरणे व १२ PYQs`,
                          semi: `${PRICING_CONFIG.validityDays} Days Unlimited Access • सर्व 24 chapters व 12 PYQs`,
                          en: `${PRICING_CONFIG.validityDays} days unlimited access • all 24 chapters & 12 PYQs`,
                        })}
                  </p>
                </div>
              </div>
              <Link
                href="/books"
                className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl border border-emerald-300 bg-white px-3.5 text-xs font-bold text-emerald-800 transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-emerald-50 touch-manipulation"
              >
                {t({ mr: "पुस्तके उघडा", semi: "Open Books", en: "Open Books" })}
              </Link>
            </CardContent>
          </Card>
        ) : (
          <Card className="border-orange-200 bg-saffron-soft/80 shadow-none">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5">
                <Crown className="mt-0.5 h-5 w-5 shrink-0 text-saffron-cta" />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold tabular-nums text-ink">
                    {t({
                      mr: `Spardha3D १-वर्ष पास • ₹${PRICING_CONFIG.allExamPassPrice} (मूळ ₹${PRICING_CONFIG.annualRegularPrice})`,
                      semi: `Spardha3D 1-Year Pass • ₹${PRICING_CONFIG.allExamPassPrice} (Regular ₹${PRICING_CONFIG.annualRegularPrice})`,
                      en: `Spardha3D 1-Year Pass • ₹${PRICING_CONFIG.allExamPassPrice} (Regular ₹${PRICING_CONFIG.annualRegularPrice})`,
                    })}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug tabular-nums text-ink-muted">
                    {t({
                      mr: `${PRICING_CONFIG.validityDays} दिवस • सर्व ४ पुस्तके, २४ धडे व १२ असली PYQ पेपर्स अनलॉक`,
                      semi: `${PRICING_CONFIG.validityDays} Days • All 4 Books, 24 Chapters & 12 Official PYQs`,
                      en: `${PRICING_CONFIG.validityDays} Days • All 4 Books, 24 Chapters & 12 Official PYQs`,
                    })}
                  </p>
                </div>
              </div>
              <Link
                href="/upgrade"
                className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] hover:bg-saffron-hover touch-manipulation"
              >
                <Crown className="h-3.5 w-3.5 shrink-0" />
                {t({ mr: "पास अनलॉक करा", semi: "Unlock Pass", en: "Unlock Pass" })}
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Private Brand Ambassador Entry — visible ONLY to linked Ambassadors */}
        {user && ambassadorSummary && (
          <Card className="border-orange-200 bg-saffron-soft/60 shadow-none">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5">
                <Megaphone className="mt-0.5 h-5 w-5 shrink-0 text-saffron-cta" />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "ब्रँड अ‍ॅम्बेसेडर डॅशबोर्ड",
                      semi: "Brand Ambassador Dashboard",
                      en: "Brand Ambassador Dashboard",
                    })}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-muted tabular-nums">
                    {t({
                      mr: `कोड: ${ambassadorSummary.code} • बाकी पेमेंट: ₹${ambassadorSummary.pendingCommissionRupees}`,
                      semi: `Code: ${ambassadorSummary.code} • Pending: ₹${ambassadorSummary.pendingCommissionRupees}`,
                      en: `Code: ${ambassadorSummary.code} • Pending payout: ₹${ambassadorSummary.pendingCommissionRupees}`,
                    })}
                  </p>
                </div>
              </div>
              <Link
                href="/ambassador"
                className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl bg-saffron-cta px-3.5 text-xs font-bold text-white transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-saffron-hover touch-manipulation"
              >
                {t({ mr: "उघडा →", semi: "Open →", en: "Open →" })}
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Priority Feedback & Complaints — visible ONLY to active Pro/Admin members */}
        {user && proActive && (
          <Card className="border-border bg-white shadow-none">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-2.5">
                <MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-brand-action" />
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "फीडबॅक व तक्रार (Pro सहाय्य)",
                      semi: "Feedback & Complaints (Pro Support)",
                      en: "Feedback & Complaints (Pro Support)",
                    })}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-ink-muted">
                    {t({
                      mr: "चुकीचे उत्तर, बग किंवा नवीन सूचना थेट टीमला पाठवा.",
                      semi: "Wrong answer, bug किंवा suggestion थेट टीमला पाठवा.",
                      en: "Report wrong answers, bugs, or suggestions directly to our team.",
                    })}
                  </p>
                </div>
              </div>
              <Link
                href="/feedback"
                className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-3.5 text-xs font-bold text-ink transition-transform duration-150 ease-out active:scale-[0.97] hover:bg-slate-50 touch-manipulation"
              >
                {t({ mr: "पाठवा →", semi: "Write →", en: "Write →" })}
              </Link>
            </CardContent>
          </Card>
        )}

        {/* Legal Footer Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 px-2 pt-1 text-[11px] font-semibold text-slate-600">
          <Link href="/about" className="inline-flex items-center gap-1 py-1.5 hover:text-brand">
            <Info className="h-3 w-3" />
            {t({ mr: "आमच्याबद्दल", semi: "About", en: "About" })}
          </Link>
          <Link href="/contact" className="py-1.5 hover:text-brand">
            {t({ mr: "संपर्क", semi: "Contact", en: "Contact" })}
          </Link>
          <Link href="/pricing" className="py-1.5 hover:text-brand">
            {t({ mr: "किंमत", semi: "Pricing", en: "Pricing" })}
          </Link>
          <Link
            href="/privacy"
            className="inline-flex items-center gap-1 py-1.5 hover:text-brand"
          >
            <ShieldCheck className="h-3 w-3" />
            {t({ mr: "गोपनीयता", semi: "Privacy", en: "Privacy" })}
          </Link>
          <Link href="/terms" className="py-1.5 hover:text-brand">
            {t({ mr: "अटी व शर्ती", semi: "Terms", en: "Terms" })}
          </Link>
          <Link href="/refund" className="py-1.5 hover:text-brand">
            {t({ mr: "परतावा धोरण", semi: "Refund Policy", en: "Refund Policy" })}
          </Link>
          <Link href="/shipping" className="py-1.5 hover:text-brand">
            {t({ mr: "डिलिव्हरी", semi: "Delivery", en: "Delivery" })}
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
