import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Card, CardContent } from "@/components/ui/card";
import { PRICING_CONFIG, SITE_CONFIG } from "@/lib/site-config";

export default function PricingPage() {
  return (
    <div className="min-h-dvh flex flex-col bg-canvas">
      <PublicHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900">
            Simple &amp; Transparent Pricing
          </h1>
          <p className="text-sm text-slate-600">
            Try Foundation Math, 3D Cubes &amp; Dice, and Sample Competitive PYQs free with no time
            limit. Unlock the full 1-Year Spardha3D All-Exam Pass when ready.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-xs font-bold uppercase text-slate-500">
                Free Starter Access
              </p>
              <p className="text-3xl font-extrabold text-slate-900 tabular-nums">
                ₹0{" "}
                <span className="text-xs font-medium text-slate-500">
                  / forever free
                </span>
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Foundation Math (पायाभूत गणित) &amp; 3D Cubes &amp; Dice (ठोकळे व फासे)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Sample Police Bharti &amp; MPSC Combine PYQ Papers with Step + Shortcut Solutions
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Marathi &amp; English Exam Term modes — no card required
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/home"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 active:scale-[0.98]"
                >
                  Start Learning Free
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-brand-action">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase text-brand-action">
                  1-Year All-Exam Pass
                </p>
                <span className="rounded-full bg-saffron-soft px-2.5 py-0.5 text-[10px] font-bold text-saffron-hover">
                  Launch Offer
                </span>
              </div>
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-lg font-bold text-slate-400 line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>
                <span className="text-3xl font-extrabold text-slate-900">
                  ₹{PRICING_CONFIG.allExamPassPrice}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  / {PRICING_CONFIG.validityDays} days
                </span>
              </div>
              <p className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-800">
                Pay just ₹{PRICING_CONFIG.allExamDiscountedPrice} with ₹
                {PRICING_CONFIG.couponDiscount} Ambassador Coupon Discount!
              </p>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Complete 24-Topic Roadmap (14 अंकगणित + 10 बुद्धिमत्ता चाचणी)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Interactive 3D &amp; Visual Labs (Trains, Time-Work, Clocks, 3D Dice &amp; More)
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Dual Solutions on every problem: Method 1 Basic + Method 2 15-sec Shortcut
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  Official Exam PYQ Vault: Police Bharti, Talathi / Saralseva (TCS) &amp; MPSC Combine
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  1-Page Shortcut Formula Cheat Sheets &amp; 10-Min Timed Speed Drills
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/upgrade"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-saffron-cta px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover active:scale-[0.98] tabular-nums"
                >
                  Unlock 1-Year Pass (₹{PRICING_CONFIG.allExamPassPrice})
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 text-center space-y-1 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">
            One-time payment • Full {PRICING_CONFIG.validityDays}-day validity from activation • No auto-renewal
          </p>
          <p className="text-slate-500">
            All prices are in Indian Rupees (INR), inclusive of applicable taxes, with zero hidden
            fees. Need help? Write to{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="font-semibold text-brand-action underline underline-offset-2"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
