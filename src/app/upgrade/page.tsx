"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Loader2,
  LockOpen,
  RefreshCw,
  ShieldCheck,
  Tag,
  WifiOff,
} from "lucide-react";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/site-config";

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayCheckoutInstance {
  open: () => void;
  on: (event: string, cb: (payload: { error?: { description?: string } }) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayCheckoutInstance;
  }
}

let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayCheckoutScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      razorpayScriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });
  return razorpayScriptPromise;
}

export default function UpgradePage() {
  const { t } = useLanguage();
  const { stage, profile } = useDemoState();
  const { user, authReady, isAdmin, getIdToken, refreshUserState } = useAuth();
  const { isOnline } = usePwaInstall();

  const [couponInput, setCouponInput] = useState<string | null>(null);
  const [appliedCode, setAppliedCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  const [payBusy, setPayBusy] = useState(false);
  const [payError, setPayError] = useState<string | null>(null);
  const [paidPreview, setPaidPreview] = useState(false);
  const [syncingAccount, setSyncingAccount] = useState(false);
  const refCheckedRef = useRef(false);

  const coupon = couponInput ?? profile.referral ?? "";
  const regularPrice = PRICING_CONFIG.annualRegularPrice;
  const basePrice = PRICING_CONFIG.allExamPassPrice;
  const finalPrice = Math.max(1, basePrice - appliedDiscount);
  const isProUnlocked = stage === "paid_pro" || isAdmin || paidPreview;
  const isAdminView = isAdmin && !paidPreview;

  // Auto-fill and validate referral coupon ONLY when arriving via a private share link (?ref=CODE).
  useEffect(() => {
    if (refCheckedRef.current || isProUnlocked || !isOnline || typeof window === "undefined") {
      return;
    }
    const rawRef = new URLSearchParams(window.location.search).get("ref") ?? "";
    const refCode = rawRef.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
    if (!refCode) return;
    refCheckedRef.current = true;
    let cancelled = false;
    void fetch("/api/coupons/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: refCode }),
    })
      .then(async (res) => ({
        ok: res.ok,
        json: (await res.json()) as {
          valid?: boolean;
          code?: string;
          discountRupees?: number;
        },
      }))
      .then(({ ok, json }) => {
        if (cancelled) return;
        setCouponInput(refCode);
        if (ok && json.valid) {
          const discount = Number(json.discountRupees ?? PRICING_CONFIG.couponDiscount);
          setAppliedCode(json.code ?? refCode);
          setAppliedDiscount(discount);
          setCouponError("");
          setCouponMsg(
            t({
              mr: `कूपन लागू झाला! ₹${discount} सूट मिळाली.`,
              semi: `Coupon applied! ₹${discount} off मिळाले.`,
              en: `Coupon applied! You saved ₹${discount}.`,
            }),
          );
        }
      })
      .catch(() => {
        // Ignore silent auto-fill network errors; student can tap Apply manually.
      });
    return () => {
      cancelled = true;
    };
  }, [isProUnlocked, isOnline, t]);

  const handleApplyCoupon = useCallback(async (overrideCode?: string) => {
    const code = (overrideCode ?? coupon).trim().toUpperCase();
    if (!code) return;
    if (!isOnline) {
      setCouponError(
        t({
          mr: "कूपन तपासण्यासाठी इंटरनेट कनेक्शन आवश्यक आहे.",
          semi: "Coupon check करण्यासाठी internet connection आवश्यक आहे.",
          en: "An internet connection is required to verify a coupon.",
        }),
      );
      return;
    }
    if (overrideCode !== undefined) {
      setCouponInput(code);
    }
    setCheckingCoupon(true);
    setCouponMsg("");
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const json = (await res.json()) as {
        valid?: boolean;
        code?: string;
        discountRupees?: number;
        finalPriceRupees?: number;
        reason?: string;
        error?: string;
      };
      if (!res.ok || !json.valid) {
        setAppliedCode("");
        setAppliedDiscount(0);
        setCouponError(
          json.reason ??
            json.error ??
            t({
              mr: "अवैध कूपन कोड. कृपया पुन्हा तपासा.",
              semi: "Invalid coupon code. कृपया पुन्हा तपासा.",
              en: "Invalid coupon code.",
            }),
        );
        return;
      }
      const discount = Number(json.discountRupees ?? PRICING_CONFIG.couponDiscount);
      const netPrice = Number(json.finalPriceRupees ?? Math.max(1, basePrice - discount));
      setAppliedCode(json.code ?? code);
      setAppliedDiscount(discount);
      setCouponMsg(
        t({
          mr: `कूपन '${json.code ?? code}' लागू झाले! ₹${discount} सूट — फक्त ₹${netPrice} भरा.`,
          semi: `Code '${json.code ?? code}' applied! ₹${discount} Student Discount मिळाले (अंतिम किंमत ₹${netPrice}).`,
          en: `Code '${json.code ?? code}' applied! ₹${discount} instant discount unlocked (Pay ₹${netPrice}).`,
        }),
      );
    } catch {
      setCouponError(
        t({
          mr: "सध्या कूपन तपासता आले नाही. इंटरनेट कनेक्शन तपासा.",
          semi: "आत्ता coupon verify करता आले नाही. Internet connection तपासा.",
          en: "Unable to verify coupon right now. Check your internet connection.",
        }),
      );
    } finally {
      setCheckingCoupon(false);
    }
  }, [basePrice, coupon, isOnline, t]);

  const handleRazorpayPay = async () => {
    setPayError(null);
    if (!isOnline) {
      setPayError(
        t({
          mr: "पेमेंट सुरू करण्यासाठी इंटरनेट कनेक्शन आवश्यक आहे.",
          semi: "Payment सुरू करण्यासाठी internet connection आवश्यक आहे.",
          en: "An internet connection is required to start checkout.",
        }),
      );
      return;
    }
    setPayBusy(true);
    try {
      const token = await getIdToken();
      if (!token || !user) {
        setPayError(
          t({
            mr: "खरेदी करण्यापूर्वी कृपया Google अकाउंटने लॉगिन करा.",
            semi: "खरेदी करण्यापूर्वी कृपया Google ने sign in करा.",
            en: "Please sign in with Google before purchasing.",
          }),
        );
        setPayBusy(false);
        return;
      }

      const [loaded, orderRes] = await Promise.all([
        loadRazorpayCheckoutScript(),
        fetch("/api/razorpay/order", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ couponCode: appliedCode }),
        }),
      ]);

      const orderJson = (await orderRes.json()) as {
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
        error?: string;
      };

      if (!orderRes.ok || !orderJson.orderId || !orderJson.keyId) {
        throw new Error(
          orderJson.error ??
            t({
              mr: "Razorpay ऑर्डर सुरू करता आली नाही.",
              semi: "Razorpay order सुरू करता आली नाही.",
              en: "Failed to initiate Razorpay order.",
            }),
        );
      }

      if (!loaded || !window.Razorpay) {
        throw new Error(
          t({
            mr: "Razorpay Checkout लोड झाले नाही. इंटरनेट कनेक्शन तपासून पुन्हा प्रयत्न करा.",
            semi: "Razorpay Checkout load झाले नाही. Internet तपासून पुन्हा try करा.",
            en: "Could not load Razorpay Checkout. Check your internet connection and try again.",
          }),
        );
      }

      const rzp = new window.Razorpay({
        key: orderJson.keyId,
        amount: orderJson.amount,
        currency: orderJson.currency ?? "INR",
        name: "Spardha3D",
        description: "Spardha3D 1-Year All-Exam Pass (365 Days)",
        order_id: orderJson.orderId,
        prefill: {
          name: profile.name || user.displayName || "Student",
          email: user.email ?? "",
          ...(profile.phone ? { contact: profile.phone } : {}),
        },
        notes: {
          couponCode: appliedCode,
        },
        theme: { color: "#1d4ed8" },
        modal: {
          ondismiss: () => setPayBusy(false),
        },
        handler: async (response: RazorpayHandlerResponse) => {
          try {
            const freshToken = (await getIdToken()) ?? token;
            const verifyRes = await fetch("/api/razorpay/verify", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${freshToken}`,
              },
              body: JSON.stringify(response),
            });
            const verifyJson = (await verifyRes.json()) as { ok?: boolean; error?: string };
            if (!verifyRes.ok || !verifyJson.ok) {
              throw new Error(
                verifyJson.error ??
                  t({
                    mr: "पेमेंट पूर्ण झाले — पडताळणी प्रलंबित आहे. कृपया १० सेकंदांनी प्रोफाइल पुन्हा उघडा.",
                    semi: "Payment captured झाले — verification pending आहे. कृपया १० सेकंदांनी Profile पुन्हा उघडा.",
                    en: "Payment captured — verification pending. Please reopen Profile in 10 seconds.",
                  }),
              );
            }
            await refreshUserState();
            setPaidPreview(true);
          } catch (err) {
            setPayError(
              err instanceof Error
                ? err.message
                : t({
                    mr: "पेमेंट पडताळणीस उशीर होत आहे. थोड्या वेळाने प्रोफाइल तपासा.",
                    semi: "Payment confirmation ला उशीर होत आहे. थोड्या वेळाने Profile तपासा.",
                    en: "Payment confirmation delayed. Check Profile in a moment.",
                  }),
            );
          } finally {
            setPayBusy(false);
          }
        },
      });

      rzp.on("payment.failed", (evt) => {
        setPayBusy(false);
        setPayError(
          evt.error?.description ??
            t({
              mr: "पेमेंट पूर्ण झाले नाही. कोणतेही पैसे कापल्याची नोंद नाही.",
              semi: "Payment पूर्ण झाले नाही. कोणतेही charge confirm झाले नाही.",
              en: "Payment was not completed. No charges were confirmed.",
            }),
        );
      });

      rzp.open();
    } catch (err) {
      setPayBusy(false);
      setPayError(
        err instanceof Error
          ? err.message
          : t({
              mr: "चेकआउट सुरू करता आले नाही.",
              semi: "Checkout सुरू करता आले नाही.",
              en: "Could not start checkout.",
            }),
      );
    }
  };

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: "स्पर्धा पास",
        semi: "1-Year Pass",
        en: "1-Year Pass",
      })}
    >
      <div className="space-y-4 p-4">
        <Card
          className={`bg-white shadow-none ${
            authReady && isProUnlocked ? "border-emerald-200" : "border-blue-200"
          }`}
        >
          <CardContent className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {authReady && isProUnlocked ? (
                <Badge variant="success">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isAdminView
                    ? t({
                        mr: "अ‍ॅडमिन अ‍ॅक्सेस सक्रिय",
                        semi: "Admin Access Active",
                        en: "Admin Access Active",
                      })
                    : t({
                        mr: "स्पर्धा पास सक्रिय",
                        semi: "1-Year Pass Active",
                        en: "1-Year Pass Active",
                      })}
                </Badge>
              ) : (
                <Badge variant="default">
                  {t({
                    mr: "स्पर्धा 3D १-वर्ष ऑल-एक्झाम पास",
                    semi: "Spardha3D 1-Year All-Exam Pass",
                    en: "Spardha3D 1-Year All-Exam Pass",
                  })}
                </Badge>
              )}
              <span className="text-xs font-semibold text-slate-600 tabular-nums">
                {t({
                  mr: `सक्रिय झाल्यापासून ${PRICING_CONFIG.validityDays} दिवस अमर्याद प्रवेश`,
                  semi: `${PRICING_CONFIG.validityDays} Days (1 Year) Unlimited Access`,
                  en: PRICING_CONFIG.allExamPassValidity,
                })}
              </span>
            </div>

            <div className="flex items-baseline gap-2 tabular-nums">
              <span className="text-base font-bold text-slate-500 line-through">
                ₹{regularPrice}
              </span>
              {appliedDiscount > 0 && (
                <span className="text-sm font-semibold text-slate-500 line-through">
                  ₹{basePrice}
                </span>
              )}
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{finalPrice}
              </span>
              <span className="text-xs font-medium text-slate-600">
                /{" "}
                {t({
                  mr: `${PRICING_CONFIG.validityDays} दिवस`,
                  semi: `${PRICING_CONFIG.validityDays} Days`,
                  en: `${PRICING_CONFIG.validityDays} Days`,
                })}
              </span>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "सर्व २४ प्रकरणे: १४ अंकगणित + १० बुद्धिमत्ता चाचणी (शून्य पाया ते MPSC)",
                  semi: "All 24 Topics: 14 Ankganit + 10 Buddhimatta (Zero to MPSC)",
                  en: "All 24 Structured Chapters (14 Arithmetic + 10 Reasoning)",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "प्रत्येक प्रश्नाचे २ हल: पद्धत १ (बेसिक स्टेप) + पद्धत २ (१५-सेकंद ट्रिक)",
                  semi: "Dual Solutions: Method 1 Basic + Method 2 Exam Hall Shortcut",
                  en: "Dual Solutions + Interactive 3D/Visual Simulations",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "असली भरती PYQs: पोलीस भरती, तलाठी/सरळसेवा (TCS) व MPSC Combine",
                  semi: "Official PYQ Vault: Police Bharti, Talathi TCS & MPSC Combine",
                  en: "Official Exam PYQs: Police Bharti, Talathi & MPSC Combine",
                })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                {t({
                  mr: "१-पेज शॉर्टकट फॉर्म्युला नोट्स व १०-मिनिट टाइमर स्पीड ड्रिल्स",
                  semi: "1-Page Formula Cheat Sheets & 10-Min Speed Drills",
                  en: "1-Page Formula Cheat Sheets & 10-Min Timed Speed Drills",
                })}
              </li>
            </ul>

            {!isOnline && !isProUnlocked && (
              <div
                role="status"
                className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900"
              >
                <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  {t({
                    mr: "तुम्ही सध्या ऑफलाइन आहात. कूपन तपासण्यासाठी व पेमेंट पूर्ण करण्यासाठी इंटरनेट कनेक्शन आवश्यक आहे.",
                    semi: "तुम्ही सध्या offline आहात. Coupon verify व payment करण्यासाठी internet connection आवश्यक आहे.",
                    en: "You are offline. An internet connection is required to verify coupons and complete payment.",
                  })}
                </span>
              </div>
            )}

            {/* Ambassador Coupon Code — hidden for Pro/Admin accounts */}
            {authReady && !isProUnlocked && (
              <div className="pt-2">
                <label
                  htmlFor="upgrade-coupon-input"
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-700 tabular-nums"
                >
                  <Tag className="h-3.5 w-3.5 text-saffron-cta" />
                  {t({
                    mr: "रेफरल कूपन कोड असल्यास टाका (पर्यायी)",
                    semi: "Have a Referral Coupon Code? (Optional)",
                    en: "Have a Referral Coupon Code? (Optional)",
                  })}
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="upgrade-coupon-input"
                    type="text"
                    value={coupon}
                    disabled={checkingCoupon || payBusy || !isOnline}
                    autoComplete="off"
                    spellCheck={false}
                    onChange={(e) => {
                      const next = e.target.value.toUpperCase();
                      setCouponInput(next);
                      if (appliedCode && next.trim() !== appliedCode) {
                        setAppliedCode("");
                        setAppliedDiscount(0);
                        setCouponMsg("");
                      }
                      setCouponError("");
                    }}
                    placeholder={t({
                      mr: "कूपन कोड टाका",
                      semi: "Enter coupon code",
                      en: "Enter coupon code",
                    })}
                    className="min-h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base uppercase text-slate-900 placeholder:text-slate-400 focus:border-brand-action focus:outline-none focus:ring-2 focus:ring-brand-action/20 disabled:bg-slate-50 disabled:text-slate-500 sm:text-sm"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    disabled={checkingCoupon || payBusy || !isOnline || !coupon.trim()}
                    onClick={() => void handleApplyCoupon()}
                  >
                    {checkingCoupon ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        {t({
                          mr: "तपासत आहे…",
                          semi: "Checking…",
                          en: "Checking…",
                        })}
                      </>
                    ) : (
                      t({
                        mr: "लागू करा",
                        semi: "Apply",
                        en: "Apply",
                      })
                    )}
                  </Button>
                </div>
                {couponMsg && (
                  <p
                    role="status"
                    className="mt-1.5 text-xs font-semibold text-emerald-700 tabular-nums"
                  >
                    {couponMsg}
                  </p>
                )}
                {couponError && (
                  <p role="alert" className="mt-1.5 text-xs font-semibold text-red-700">
                    {couponError}
                  </p>
                )}
              </div>
            )}

            {!authReady ? (
              <div
                role="status"
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-600"
              >
                <Loader2 className="h-4 w-4 animate-spin text-brand-action" />
                {t({
                  mr: "अकाउंट स्टेटस तपासत आहे…",
                  semi: "Account status check करत आहे…",
                  en: "Checking account status…",
                })}
              </div>
            ) : !user ? (
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-medium text-slate-600">
                  {t({
                    mr: "पेमेंट आणि तुमचा पास तुमच्या खात्यावर सुरक्षित सेव्ह ठेवण्यासाठी आधी लॉगिन करा.",
                    semi: "तुमचा 1-Year All-Exam Pass खात्यावर सेव्ह राहण्यासाठी आधी Google Login करा.",
                    en: "Sign in first so your 1-Year All-Exam Pass is safely saved to your account.",
                  })}
                </p>
                <Link
                  href="/login?next=/upgrade"
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.sessionStorage.setItem("spardha3d_post_login_next", "/upgrade");
                    }
                  }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-saffron-cta px-6 text-base font-semibold text-white tabular-nums transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
                >
                  <LockOpen className="h-4 w-4 shrink-0" />
                  {t({
                    mr: `लॉगिन करा व ₹${finalPrice} भरा`,
                    semi: `Login to Pay ₹${finalPrice}`,
                    en: `Login to Pay ₹${finalPrice}`,
                  })}
                </Link>
              </div>
            ) : isProUnlocked ? (
              <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-700" />
                  <p className="text-sm font-bold text-emerald-900">
                    {isAdminView
                      ? t({
                          mr: "अ‍ॅडमिन अ‍ॅक्सेस सक्रिय!",
                          semi: "Admin Access Active!",
                          en: "Admin Access Active!",
                        })
                      : t({
                          mr: "स्पर्धा पास अनलॉक झाला!",
                          semi: "Pro Pass Unlocked!",
                          en: "Pro Unlocked!",
                        })}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-emerald-800">
                  {isAdminView
                    ? t({
                        mr: "तुम्ही अ‍ॅडमिन खात्याने लॉगिन केले आहे. सर्व २४ प्रकरणे, शॉर्टकट नोट्स आणि PYQ पेपर्स पूर्ण अनलॉक आहेत — पेमेंट करण्याची आवश्यकता नाही.",
                        semi: "तुम्ही Admin account ने लॉगिन आहात. सर्व २४ प्रकरणे, शॉर्टकट नोट्स आणि PYQ पेपर्स पूर्ण अनलॉक आहेत — payment करण्याची गरज नाही.",
                        en: "You are signed in with an Admin account. All 24 chapters, shortcut notes, and PYQ papers are unlocked — no payment needed.",
                      })
                    : t({
                        mr: "तुमचा Spardha3D १-वर्ष ऑल-एक्झाम पास सक्रिय झाला आहे. सर्व २४ प्रकरणे, नोट्स आणि PYQ पेपर्स अनलॉक आहेत!",
                        semi: "तुमचा Spardha3D 1-Year Pass सक्रिय झाला आहे. सर्व २४ प्रकरणे, Notes आणि PYQ पेपर्स अनलॉक आहेत!",
                        en: "Your Spardha3D 1-Year All-Exam Pass is active. All 24 chapters, shortcut notes, and PYQ papers are unlocked!",
                      })}
                </p>
                <Link
                  href="/home"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-brand-action px-4 py-2.5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-brand active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
                >
                  {t({
                    mr: "होम स्क्रीनवर जा →",
                    semi: "Go to Pro Home Screen →",
                    en: "Go to Pro Home Screen →",
                  })}
                </Link>
              </div>
            ) : (
              <div className="space-y-2.5">
                {stage === "guest" && (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
                    <span className="font-medium">
                      {t({
                        mr: "अकाउंट स्टेटस सिंक प्रलंबित आहे.",
                        semi: "Account sync pending — धीमे इंटरनेटमुळे असू शकते.",
                        en: "Account sync pending due to network.",
                      })}
                    </span>
                    <button
                      type="button"
                      disabled={syncingAccount || !isOnline}
                      onClick={() => {
                        setSyncingAccount(true);
                        void refreshUserState().finally(() => setSyncingAccount(false));
                      }}
                      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1 text-xs font-bold text-amber-900 hover:bg-amber-100 cursor-pointer touch-manipulation disabled:opacity-60"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${syncingAccount ? "animate-spin" : ""}`} />
                      {t({
                        mr: "पुन्हा तपासा",
                        semi: "Retry",
                        en: "Retry",
                      })}
                    </button>
                  </div>
                )}
                <Button
                  size="lg"
                  variant="accent"
                  className="w-full tabular-nums"
                  disabled={payBusy || !isOnline}
                  onClick={() => void handleRazorpayPay()}
                >
                  {payBusy ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LockOpen className="h-4 w-4" />
                  )}
                  {payBusy
                    ? t({
                        mr: "Razorpay उघडत आहे…",
                        semi: "Razorpay उघडत आहे…",
                        en: "Opening Razorpay…",
                      })
                    : t({
                        mr: `UPI / कार्डने ₹${finalPrice} भरा`,
                        semi: `Pay ₹${finalPrice} via UPI / Card`,
                        en: `Pay ₹${finalPrice} via UPI / Card`,
                      })}
                </Button>
              </div>
            )}

            {payError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
              >
                {payError}
              </p>
            )}

            <p className="text-center text-[11px] font-medium text-slate-600">
              {t({
                mr: "एकदाच पेमेंट • ऑटो-रिन्यूअल नाही • तात्काळ डिजिटल सक्रियता",
                semi: "1-Time Payment • Zero Auto-Renewal • तात्काळ सक्रिय",
                en: "1-Time Payment • Zero Auto-Renewal • Instant Digital Activation",
              })}
            </p>
            <p className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-center text-[11px] text-slate-600 border border-slate-200/80">
              {t({
                mr: "टीप: PhonePe / GPay मध्ये merchant नाव “Abhyas3D” दिसू शकते — हे आमचेच अधिकृत Razorpay खाते आहे.",
                semi: "Note: PhonePe / GPay मध्ये merchant नाव “Abhyas3D” दिसू शकते — हे आमचेच official Razorpay account आहे.",
                en: "Note: Your UPI app (PhonePe/GPay) may show merchant name “Abhyas3D” — it is our official Razorpay account.",
              })}
            </p>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
