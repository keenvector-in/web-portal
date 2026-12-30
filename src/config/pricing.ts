// Plans shown on /pricing. Features list only what is live (kb/08-market claims rules, 2026-12-19
// redesign): SSO, the uptime SLA, custom roles and Enterprise are left out until they exist.
export const contactTiers = ["1,000", "2,500", "5,000", "10,000"] as const;
export type ContactTier = (typeof contactTiers)[number];

export interface PricingPlan {
  name: string;
  /** Monthly price in rupees per contact tier. */
  prices: Record<ContactTier, number>;
  tagline: string;
  featuresLead: string;
  features: string[];
  cta: "Sign up free" | "Talk to us";
  featured?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    prices: { "1,000": 1999, "2,500": 2999, "5,000": 4499, "10,000": 6999 },
    tagline: "For a small team moving off one shared phone.",
    featuresLead: "Includes",
    features: ["5 users", "Shared inbox: WhatsApp, Instagram, website chat, email", "Leads and contacts", "Website builder"],
    cta: "Sign up free",
  },
  {
    name: "Growth",
    prices: { "1,000": 4999, "2,500": 6499, "5,000": 8999, "10,000": 12999 },
    tagline: "For teams that want replies to go out on their own.",
    featuresLead: "Everything in Starter, plus",
    features: ["15 users", "Auto-replies on Instagram and WhatsApp", "AI assistant trained on your documents", "WhatsApp template approval"],
    cta: "Sign up free",
    featured: true,
  },
  {
    name: "Advanced",
    prices: { "1,000": 9999, "2,500": 12999, "5,000": 16999, "10,000": 22999 },
    tagline: "For businesses connecting their own systems.",
    featuresLead: "Everything in Growth, plus",
    features: ["50 users", "Message API with keys and idempotency", "Webhooks to your own endpoint"],
    cta: "Talk to us",
  },
];

/** Annual billing discount applied to the monthly list price. */
export const ANNUAL_DISCOUNT = 0.2;

/**
 * Pay-as-you-go message rates, drawn from the workspace's prepaid wallet. Must match
 * the `rates` rows in core-engine billing-service (paise per message: whatsapp 15,
 * instagram 5, email 5, slack 2) — change both together.
 */
export interface UsageRate {
  channel: string;
  /** Rupees per message sent by a workflow, campaign or the API; replies typed in the Inbox are not metered. */
  perMessage: number;
  note: string;
}

export const usageRates: UsageRate[] = [
  { channel: "WhatsApp", perMessage: 0.15, note: "Meta bills its own WhatsApp charges to your WhatsApp Business Account directly; we add a flat ₹0.15 per message." },
  { channel: "Instagram DMs", perMessage: 0.05, note: "Includes comment replies and private replies." },
  { channel: "Email", perMessage: 0.05, note: "Per email sent from your connected domain." },
  { channel: "Slack", perMessage: 0.02, note: "Alerts and forwards posted to your Slack workspace." },
];

/** Wallet top-up bounds, in rupees — billing-service rejects anything outside them. */
export const WALLET_TOPUP_MIN = 500;
export const WALLET_TOPUP_MAX = 100000;
