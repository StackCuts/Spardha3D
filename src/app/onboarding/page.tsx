"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2, UserCheck, WifiOff } from "lucide-react";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AppLanguage, useLanguage } from "@/lib/i18n";
import { useDemoState } from "@/lib/demo-state";
import { useAuth } from "@/lib/auth-context";

const DISTRICTS = [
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

function getSafeNextPath(): string | null {
  if (typeof window === "undefined") return null;
  const paramNext = new URLSearchParams(window.location.search).get("next");
  const storedNext = window.sessionStorage.getItem("spardha3d_post_login_next");
  const candidate = (paramNext || storedNext || "").trim();
  if (
    candidate.startsWith("/") &&
    !candidate.startsWith("//") &&
    !candidate.startsWith("/login") &&
    !candidate.startsWith("/onboarding")
  ) {
    return candidate;
  }
  return null;
}

export default function OnboardingPage() {
  const router = useRouter();
  const { lang, setLang, t } = useLanguage();
  const { stage, setProfile, setStage } = useDemoState();
  const { user, authReady, hasProfile, isAdmin, saveProfile } = useAuth();
  const { isOnline } = usePwaInstall();
  const [nameInput, setNameInput] = useState<string | null>(null);
  const [phoneInput, setPhoneInput] = useState("");
  const [district, setDistrict] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Name is pre-filled from the Google account until the student edits it.
  const name = nameInput ?? user?.displayName ?? "";
  const isRedirecting =
    authReady && Boolean(user) && (hasProfile === true || isAdmin);

  // Signed-in admin or student who already finished onboarding -> skip setup.
  useEffect(() => {
    if (authReady && user && (hasProfile === true || isAdmin) && !saving) {
      const next = getSafeNextPath();
      if (typeof window !== "undefined") {
        window.sessionStorage.removeItem("spardha3d_post_login_next");
      }
      router.replace(next ?? "/home");
    }
  }, [authReady, user, hasProfile, isAdmin, saving, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim();
    const digits = phoneInput.replace(/\D/g, "");
    const normalizedPhone =
      digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;

    if (!finalName) {
      setSaveError(
        t({
          mr: "कृपया तुमचे पूर्ण नाव टाका.",
          semi: "कृपया तुमचे नाव टाका.",
          en: "Please enter your full name.",
        }),
      );
      return;
    }
    if (normalizedPhone.length !== 10) {
      setSaveError(
        t({
          mr: "कृपया १० अंकी वैध मोबाईल नंबर टाका.",
          semi: "कृपया 10-digit Mobile Number टाका.",
          en: "Please enter a valid 10-digit mobile number.",
        }),
      );
      return;
    }

    if (user) {
      if (!isOnline) {
        setSaveError(
          t({
            mr: "प्रोफाइल सेव्ह करण्यासाठी इंटरनेट कनेक्शन आवश्यक आहे.",
            semi: "Profile save करण्यासाठी internet connection आवश्यक आहे.",
            en: "An internet connection is required to save your profile.",
          }),
        );
        return;
      }
      setSaving(true);
      setSaveError(null);
      try {
        await saveProfile({
          name: finalName,
          phone: normalizedPhone,
          district,
          referral: "",
          lang,
        });
      } catch {
        setSaving(false);
        setSaveError(
          t({
            mr: "प्रोफाइल सेव्ह होऊ शकले नाही. इंटरनेट तपासा व पुन्हा प्रयत्न करा.",
            semi: "Profile save होऊ शकले नाही. Internet check करा आणि पुन्हा try करा.",
            en: "Could not save your profile. Check your internet and try again.",
          }),
        );
        return;
      }
    }
    setProfile({ name: finalName, phone: normalizedPhone, district, referral: "" });
    if (stage !== "paid_pro") setStage("trial_new");
    const next = getSafeNextPath();
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem("spardha3d_post_login_next");
    }
    router.push(next ?? "/home");
  };

  return (
    <div className="min-h-dvh flex items-center justify-center bg-slate-50 p-4">
      <Card className="w-full max-w-md border border-slate-200 bg-white shadow-none">
        <CardContent className="p-6">
          <div className="mb-4 flex items-center gap-2 text-brand-action">
            <UserCheck className="h-5 w-5" />
            <span className="text-xs font-bold uppercase tracking-wider">
              {t({
                mr: "२० सेकंदांचा सेटअप",
                semi: "20-Second Setup",
                en: "20-Second Setup",
              })}
            </span>
          </div>

          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "तुमची माहिती भरा",
              semi: "स्टुडंट प्रोफाइल सेट करा",
              en: "Set up your Student Profile",
            })}
          </h1>

          {user && !isOnline && (
            <p
              role="status"
              className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900"
            >
              <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
              <span>
                {t({
                  mr: "तुम्ही ऑफलाइन आहात. प्रोफाइल सेव्ह करण्यासाठी इंटरनेट कनेक्शन आवश्यक आहे.",
                  semi: "तुम्ही offline आहात. Profile save करण्यासाठी internet आवश्यक आहे.",
                  en: "You are offline. An internet connection is required to save your profile.",
                })}
              </span>
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="onboarding-name"
                className="block text-xs font-semibold text-slate-700"
              >
                {t({
                  mr: "विद्यार्थ्याचे पूर्ण नाव",
                  semi: "Student Name (विद्यार्थ्याचे नाव)",
                  en: "Student Full Name",
                })}
              </label>
              <input
                id="onboarding-name"
                type="text"
                required
                autoComplete="name"
                disabled={saving || isRedirecting}
                value={name}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  setSaveError(null);
                }}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20 disabled:bg-slate-50 disabled:text-slate-500 sm:text-sm"
                placeholder="e.g. Rahul Patil"
              />
              <p className="mt-1 text-[11px] text-slate-600">
                {t({
                  mr: "पालकांच्या Google अकाउंटचे नाव असल्यास विद्यार्थ्याचे नाव लिहा.",
                  semi: "पालकांचे नाव दिसत असल्यास विद्यार्थ्याचे नाव लिहा.",
                  en: "If your parent's name appears, replace it with the student's name.",
                })}
              </p>
            </div>

            <div>
              <label
                htmlFor="onboarding-phone"
                className="block text-xs font-semibold text-slate-700"
              >
                {t({
                  mr: "मोबाईल / WhatsApp नंबर (१० अंक)",
                  semi: "Mobile / WhatsApp Number (10 Digits)",
                  en: "Mobile / WhatsApp Number",
                })}
              </label>
              <input
                id="onboarding-phone"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                disabled={saving || isRedirecting}
                value={phoneInput}
                onChange={(e) => {
                  setPhoneInput(e.target.value);
                  setSaveError(null);
                }}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20 disabled:bg-slate-50 disabled:text-slate-500 sm:text-sm"
                placeholder="e.g. 9876543210"
              />
            </div>

            <div>
              <label
                htmlFor="onboarding-district"
                className="block text-xs font-semibold text-slate-700"
              >
                {t({
                  mr: "जिल्हा (District)",
                  semi: "जिल्हा (District)",
                  en: "District",
                })}
              </label>
              <select
                id="onboarding-district"
                required
                disabled={saving || isRedirecting}
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20 disabled:bg-slate-50 disabled:text-slate-500 sm:text-sm"
              >
                <option value="" disabled>
                  {t({
                    mr: "तुमचा जिल्हा निवडा",
                    semi: "Select your District",
                    en: "Select your District",
                  })}
                </option>
                {DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span
                id="onboarding-medium-label"
                className="block text-xs font-semibold text-slate-700"
              >
                {t({
                  mr: "अभ्यासाचे माध्यम (Medium)",
                  semi: "अभ्यासाचे माध्यम (Medium)",
                  en: "Preferred Medium",
                })}
              </span>
              <div
                role="group"
                aria-labelledby="onboarding-medium-label"
                className="mt-1.5 grid grid-cols-3 gap-2"
              >
                {(
                  [
                    { id: "mr", label: "मराठी" },
                    { id: "semi", label: "Semi-Eng" },
                    { id: "en", label: "English" },
                  ] as { id: AppLanguage; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={lang === opt.id}
                    disabled={saving || isRedirecting}
                    onClick={() => setLang(opt.id)}
                    className={`min-h-11 rounded-xl border py-2.5 text-xs font-bold transition-colors cursor-pointer touch-manipulation disabled:opacity-60 ${
                      lang === opt.id
                        ? "border-brand-action bg-brand-soft text-brand"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {saveError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {saveError}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              variant="accent"
              className="w-full"
              disabled={saving || isRedirecting || (Boolean(user) && !isOnline)}
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t({
                    mr: "सेव्ह होत आहे…",
                    semi: "Saving…",
                    en: "Saving…",
                  })}
                </>
              ) : isRedirecting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  {t({
                    mr: "पुढे जात आहे…",
                    semi: "Redirecting…",
                    en: "Redirecting…",
                  })}
                </>
              ) : (
                <>
                  {t({
                    mr: "मोफत अभ्यास सुरू करा",
                    semi: "Start Free Learning",
                    en: "Start Free Learning",
                  })}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
