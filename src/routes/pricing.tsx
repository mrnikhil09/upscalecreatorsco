import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Sparkles, Crown, Rocket } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Upscale Creators Co." },
      { name: "description", content: "Transparent INR pricing for creator campaigns, UGC, and full-service influencer marketing. Three plans built for ambitious Indian brands." },
      { property: "og:title", content: "Pricing — Upscale Creators Co." },
      { property: "og:description", content: "Three plans, priced in INR, for brands ready to move culture." },
    ],
  }),
  component: PricingPage,
});

type Plan = {
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  cta: string;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    name: "Ignite",
    price: "₹3,50,000",
    cadence: "per campaign",
    tagline: "For emerging brands testing their first cultural moment.",
    icon: Rocket,
    features: [
      "Up to 5 vetted creators",
      "1 platform (Instagram or YouTube Shorts)",
      "Creative brief & script direction",
      "Performance dashboard access",
      "Campaign wrap report",
      "2 rounds of revisions",
    ],
    cta: "Start with Ignite",
  },
  {
    name: "Momentum",
    price: "₹12,00,000",
    cadence: "per quarter",
    tagline: "Our most-loved plan for scaling brands ready to compound.",
    icon: Sparkles,
    features: [
      "Up to 20 creators across tiers",
      "Multi-platform (IG, YT, LinkedIn, X)",
      "Dedicated campaign strategist",
      "UGC library + whitelisting rights",
      "Weekly performance reviews",
      "Paid amplification setup",
      "Unlimited revisions",
    ],
    cta: "Book Momentum",
    featured: true,
  },
  {
    name: "Cultural Icon",
    price: "₹45,00,000+",
    cadence: "per year",
    tagline: "For category leaders building long-term creator equity.",
    icon: Crown,
    features: [
      "Unlimited creator pool + exclusives",
      "Full-funnel cultural strategy",
      "Founder-led account team",
      "Owned IP & branded show development",
      "Talent management & PR integration",
      "Global market activation",
      "Real-time war-room reporting",
    ],
    cta: "Request proposal",
  },
];

function PricingPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-hidden">
      {/* Ambient orbs */}
      <div className="orb" style={{ width: 520, height: 520, top: -160, left: -140, background: "oklch(0.62 0.26 295 / 0.35)" }} />
      <div className="orb" style={{ width: 420, height: 420, bottom: -120, right: -100, background: "oklch(0.48 0.24 265 / 0.3)", animationDelay: "-6s" }} />

      {/* Nav */}
      <header className="relative z-20 flex items-center justify-between px-6 md:px-12 py-6">
        <Link to="/" className="font-display text-lg tracking-tight">
          UPSCALE<span className="text-[color:var(--purple)]">.</span>
        </Link>
        <Link to="/" className="text-xs uppercase tracking-[0.24em] text-muted-foreground hover:text-foreground transition">
          ← Back to home
        </Link>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-6 md:px-12 pt-16 pb-20 text-center max-w-5xl mx-auto">
        <div className="eyebrow justify-center mb-8">Pricing · INR</div>
        <h1 className="text-hero text-6xl md:text-8xl text-balance">
          Priced for <span className="font-editorial text-[color:var(--gold)]">ambition</span>.
          <br />
          Built for <span className="text-gradient-luxe">culture</span>.
        </h1>
        <p className="mt-8 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
          Three transparent plans. No hidden retainers, no vanity metrics. Every rupee traceable to a cultural outcome.
        </p>
      </section>

      {/* Plans */}
      <section className="relative z-10 px-6 md:px-12 pb-24">
        <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <article
                key={plan.name}
                className={`relative rounded-3xl p-8 md:p-10 flex flex-col tilt-card ${
                  plan.featured
                    ? "bg-gradient-to-br from-[color:var(--purple)]/20 via-card to-[color:var(--royal)]/10 border border-[color:var(--purple)]/40"
                    : "glass"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[color:var(--purple)] text-[color:var(--bone)] text-[10px] uppercase tracking-[0.24em] font-medium">
                    Most chosen
                  </div>
                )}

                <div className="flex items-center gap-3 mb-6">
                  <div className={`h-11 w-11 rounded-2xl grid place-items-center ${plan.featured ? "bg-[color:var(--purple)]/25" : "bg-white/5"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-2xl">{plan.name}</h2>
                </div>

                <p className="text-sm text-muted-foreground min-h-[3rem]">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="text-hero text-5xl md:text-6xl">{plan.price}</span>
                </div>
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">{plan.cadence}</span>

                <div className="divider-hair my-8" />

                <ul className="space-y-3 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className={`h-4 w-4 mt-0.5 shrink-0 ${plan.featured ? "text-[color:var(--gold)]" : "text-[color:var(--purple)]"}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="/#contact"
                  className={`mt-10 ${plan.featured ? "btn-glow" : "btn-ghost-luxe"} w-full`}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>

        {/* Footnote */}
        <div className="max-w-3xl mx-auto mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            All prices exclusive of 18% GST. Custom scopes, exclusivity windows, and equity-linked deals available on request.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/#contact" className="btn-luxe">Talk to a strategist</a>
            <Link to="/" className="btn-ghost-luxe">Explore the studio</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
