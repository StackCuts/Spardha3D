export const SITE_CONFIG = {
  brandName: "Spardha3D",
  marathiBrandName: "स्पर्धा 3D",
  legalEntity: "Spardha3D (Individual / Sole Proprietorship)",
  websiteUrl: "https://spardha3d.vercel.app",
  supportEmail: "imayur1588@outlook.com",
  supportPhoneDisplay: "+91-8080068204",
  supportPhoneHref: "tel:+918080068204",
  whatsappHref: "https://wa.me/918080068204",
  publicLocation: "Maharashtra, India",
  operatingAddress: "Maharashtra, India - 444705",
  supportHours: "Monday – Saturday, 10:00 AM – 6:00 PM IST",
  policyLastUpdated: "December 18, 2026",
} as const;

export const PRICING_CONFIG = {
  annualRegularPrice: 799,
  allExamPassPrice: 299,
  couponDiscount: 50,
  allExamDiscountedPrice: 249,
  ambassadorCommission: 50,
  validityDays: 365,
  allExamPassValidity: "365 Days (1 Year) Unlimited Access from Activation",
} as const;

export type PassPlanId = "spardha_annual_299";

export interface PassPlanSpec {
  id: PassPlanId;
  label: string;
  priceRupees: number;
  defaultCouponDiscount: number;
  defaultCommissionRupees: number;
  durationDays: number;
  validityLabel: string;
  enabledForCheckout: boolean;
}

export const PASS_PLANS: Record<PassPlanId, PassPlanSpec> = {
  spardha_annual_299: {
    id: "spardha_annual_299",
    label: "Spardha3D 1-Year All-Exam Pass",
    priceRupees: PRICING_CONFIG.allExamPassPrice,
    defaultCouponDiscount: PRICING_CONFIG.couponDiscount,
    defaultCommissionRupees: PRICING_CONFIG.ambassadorCommission,
    durationDays: PRICING_CONFIG.validityDays,
    validityLabel: PRICING_CONFIG.allExamPassValidity,
    enabledForCheckout: true,
  },
};

export const ACTIVE_CHECKOUT_PLAN_ID: PassPlanId = "spardha_annual_299";
