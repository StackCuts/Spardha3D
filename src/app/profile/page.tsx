"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Crown,
  Download,
  Edit3,
  Flame,
  Info,
  LogIn,
  LogOut,
  MapPin,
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

export default function ProfilePage() {
  const { t, lang } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();
  const { stage, profile, setProfile } = useDemoState();
  const { user, authReady, isAdmin, signOut, saveProfile } = useAuth();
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
  const [cloudError, setCloudError] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const displayName =
    profile.name.trim() || user?.displayName || t({ mr: "स्पर्धक मित्र", semi: "Aspirant", en: "Aspirant" });

  const openEditor = () => {
    setDraftName(profile.name);
    setDraftPhone(profile.phone ?? "");
    setDraftDistrict(profile.district || "Maharashtra");
    setEditError(null);
    setEditing(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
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
    const next = {
      ...profile,
      name: trimmedName,
      phone: cleanPhone.slice(0, 20),
      district: draftDistrict || "Maharashtra",
    };
    setProfile(next);
    setCloudError(false);
    if (user) {
      try {
        await saveProfile({ ...next, lang });
      } catch {
        setCloudError(true);
      }
    }
    setEditing(false);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <AppShell title="Profile">
      <div className="space-y-4 p-4 pb-8">
        <Card className="border-slate-200/90 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 text-white shadow-xs">
                  {profile.name.trim() ? (
                    <span className="text-lg font-extrabold">
                      {profile.name.trim().charAt(0).toUpperCase()}
                    </span>
                  ) : (
                    <UserCircle2 className="h-7 w-7" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h1 className="truncate text-base font-extrabold text-slate-900">
                      {displayName}
                    </h1>
                    {isAdmin ? (
                      <Badge variant="success" className="text-[10px]">
                        Admin
                      </Badge>
                    ) : stage === "paid_pro" ? (
                      <Badge variant="success" className="text-[10px]">
                        Pro Active
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-blue-200 bg-blue-50 text-blue-700 text-[10px]"
                      >
                        Free Starter
                      </Badge>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                    <span className="truncate">
                      {profile.district || "Maharashtra"} • Police / Talathi / MPSC
                      {profile.phone ? ` • ${profile.phone}` : ""}
                    </span>
                  </p>
                </div>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={openEditor}
                  className="inline-flex h-8 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                  Edit
                </button>
              )}
            </div>

            {editing && (
              <form onSubmit={handleSaveProfile} className="space-y-2.5 rounded-xl bg-slate-50 p-3">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  placeholder="तुमचे पूर्ण नाव"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="tel"
                  value={draftPhone}
                  onChange={(e) => setDraftPhone(e.target.value)}
                  placeholder="10-digit Mobile Number"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
                <select
                  value={draftDistrict}
                  onChange={(e) => setDraftDistrict(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                >
                  {DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                {editError && <p className="text-[11px] font-semibold text-red-600">{editError}</p>}
                {cloudError && (
                  <p className="text-[11px] text-amber-700">
                    Saved locally; cloud sync pending.
                  </p>
                )}
                <div className="flex gap-2">
                  <Button type="submit" size="sm">
                    Save
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}

            {authReady && (
              <div className="flex items-center justify-between gap-2 rounded-xl bg-slate-50 px-3 py-2">
                <p className="min-w-0 truncate text-[11px] font-medium text-slate-600">
                  {user
                    ? user.email ?? "Google account"
                    : t({
                        mr: "गेस्ट मोड — लॉगिन करून प्रगती सुरक्षित ठेवा",
                        semi: "Guest mode — Sign in to save progress",
                        en: "Guest mode — sign in to save your progress",
                      })}
                </p>
                {user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={signingOut}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Sign out
                  </button>
                ) : (
                  <Link
                    href="/login"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-blue-700 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-blue-800"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Sign In
                  </Link>
                )}
              </div>
            )}

            {isAdmin && (
              <Link href="/admin" className="block">
                <Button size="sm" variant="outline" className="w-full">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Open Spardha3D Admin Console
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>

        {/* Stats Card */}
        <Card className="border-slate-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span className="text-xs font-extrabold text-slate-900">
                  Level {rank.level} • {t(rank.title)}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                <Flame className="h-3 w-3" /> {streakCount}d
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold text-slate-900">{totalXP}</p>
                <p className="text-[10px] text-slate-500">Total XP</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold text-slate-900">
                  {completedTotal}/{LIVE_MODULES_TOTAL}
                </p>
                <p className="text-[10px] text-slate-500">Modules</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5">
                <p className="text-base font-extrabold text-slate-900">{quizCorrectTotal}</p>
                <p className="text-[10px] text-slate-500">MCQs Solved</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className={`rounded-xl border p-2 text-center text-[10px] ${
                    b.unlocked
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-slate-200 bg-slate-50 text-slate-400"
                  }`}
                >
                  <div className="text-base">{b.emoji}</div>
                  <p className="font-bold truncate">{t(b.title)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Language, Sync & Install */}
        <Card className="border-slate-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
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
                className="w-full"
              >
                <Download className="h-4 w-4" />
                Install Spardha3D App
              </Button>
            )}

            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs">
              <div className="flex items-center gap-2 font-semibold text-slate-700 min-w-0">
                {syncStatus === "synced" ? (
                  <Cloud className="h-4 w-4 text-emerald-600 shrink-0" />
                ) : (
                  <CloudOff className="h-4 w-4 text-slate-400 shrink-0" />
                )}
                <div className="min-w-0">
                  <span className="block truncate">Cloud Progress Sync</span>
                  {syncStatus === "synced" && lastSyncedAt && (
                    <span className="block text-[10px] text-slate-400">
                      Auto-saved to Firestore
                    </span>
                  )}
                </div>
              </div>
              {syncStatus === "guest" ? (
                <Link href="/login">
                  <Badge variant="outline" className="text-[10px] border-blue-200 bg-blue-50 text-blue-700">
                    Sign in to Sync
                  </Badge>
                </Link>
              ) : syncStatus === "synced" ? (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 cursor-pointer"
                >
                  <CheckCircle2 className="h-3 w-3" /> Synced
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void syncNow()}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 cursor-pointer"
                >
                  <RefreshCw className="h-3 w-3" /> Sync
                </button>
              )}
            </div>

            <div className="border-t border-slate-100 pt-2.5 flex items-center justify-between">
              <span className="text-xs text-slate-500">Local Progress</span>
              {confirmReset ? (
                <div className="flex gap-1.5">
                  <Button
                    size="sm"
                    variant="default"
                    className="bg-red-600 text-white hover:bg-red-700"
                    onClick={() => {
                      resetProgress();
                      setConfirmReset(false);
                    }}
                  >
                    Confirm Reset
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirmReset(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-red-600 cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" /> Reset
                </button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Course Plan Card */}
        <Card className="border-slate-200/80 bg-slate-50/70">
          <CardContent className="flex items-center justify-between gap-3 p-3.5">
            <div className="flex items-center gap-2.5 min-w-0">
              <Crown className="h-5 w-5 shrink-0 text-amber-500" />
              <div className="min-w-0">
                <p className="truncate text-xs font-extrabold text-slate-900">
                  Spardha3D 1-Year Pass • ₹{PRICING_CONFIG.allExamPassPrice} (Regular ₹
                  {PRICING_CONFIG.annualRegularPrice})
                </p>
                <p className="truncate text-[11px] text-slate-500">
                  ₹{PRICING_CONFIG.couponDiscount} off with Ambassador coupon (₹
                  {PRICING_CONFIG.allExamDiscountedPrice}) • {PRICING_CONFIG.validityDays} Days
                </p>
              </div>
            </div>
            <Link href="/pricing" className="shrink-0">
              <Button size="sm" variant="outline" className="h-8 text-xs">
                Pricing
              </Button>
            </Link>
          </CardContent>
        </Card>

        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-2 pt-1 text-[11px] font-semibold text-slate-500">
          <Link href="/about" className="inline-flex items-center gap-1 hover:text-blue-700">
            <Info className="h-3 w-3" />
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-700">
            Contact
          </Link>
          <Link href="/pricing" className="hover:text-blue-700">
            Pricing
          </Link>
          <Link href="/privacy" className="inline-flex items-center gap-1 hover:text-blue-700">
            <ShieldCheck className="h-3 w-3" />
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-blue-700">
            Terms
          </Link>
          <Link href="/refund" className="hover:text-blue-700">
            Refund Policy
          </Link>
          <Link href="/shipping" className="hover:text-blue-700">
            Delivery
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
