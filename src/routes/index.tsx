import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useInView, animate } from "motion/react";
import {
  ArrowUpRight, Instagram, Youtube, Sparkles, Users, Rocket, Target,
  Wand2, Video, LineChart, Crown, Handshake, TrendingUp, Play,
  Phone, MessageCircle, Mail, MapPin, ArrowRight, Check, Plus, Minus,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import creator2 from "@/assets/creator-2.jpg";
import { CREATORS as ROSTER } from "@/data/creators";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Upscale Creators — Influence That Moves Culture" },
      { name: "description", content: "India's next-generation creator agency. We build campaigns that people actually remember — with premium creators, ambitious brands and cultural intent." },
    ],
  }),
  component: Home,
});

/* ---------- Data ---------- */

const STATS = [
  { value: 2, prefix: "₹", suffix: "L+", label: "Campaign revenue" },
  { value: 26, suffix: "+", label: "Creators represented" },
  { value: 37, suffix: "+", label: "Campaigns delivered" },
  { value: 92, suffix: "%", label: "Repeat clients" },
];

const SERVICES = [
  { icon: Crown, title: "Creator Management", desc: "End-to-end representation for Creators building Generational Brands." },
  { icon: Sparkles, title: "Influencer Marketing", desc: "Campaigns engineered around Cultural moments, not calendar slots." },
  { icon: Video, title: "UGC & Content Studio", desc: "In-house production of scroll-stopping social content, at scale." },
  { icon: Wand2, title: "Brand Strategy", desc: "Positioning and narrative work for brands entering the Creator Economy." },
  { icon: Handshake, title: "Talent Representation", desc: "Contracts, negotiations and long-term deal architecture." },
  { icon: LineChart, title: "Campaign Analytics", desc: "Measurement frameworks that go far beyond Likes and Views." },
  { icon: TrendingUp, title: "Personal Branding", desc: "Turning voice, taste and presence into an enduring asset." },
  { icon: Rocket, title: "Paid Collaborations", desc: "Media-backed Creator Partnerships with measurable outcomes." },
];

const FEATURED_NAMES = ["Pari", "Arushi Kanwar", "Ananya", "Aditi Soni"];
const CREATORS = FEATURED_NAMES
  .map((n) => ROSTER.find((c) => c.name === n))
  .filter(Boolean) as typeof ROSTER;

const BRANDS = [
  "NYKAA", "MYNTRA", "BOAT", "MAMAEARTH", "CULT.FIT", "TIRA",
  "SUGAR COSMETICS", "THE SOULED STORE", "WAKEFIT", "MOKOBARA", "PLUM", "SNITCH",
];

const PROCESS = [
  { n: "01", t: "Discover", d: "We audit your brand, audience and cultural territory." },
  { n: "02", t: "Strategize", d: "A Campaign thesis rooted in what culture is actually talking about." },
  { n: "03", t: "Match", d: "Creators are cast — not shortlisted — with intent and taste." },
  { n: "04", t: "Launch", d: "Concept, production, delivery. Fully managed, obsessively polished." },
  { n: "05", t: "Optimize", d: "Live optimization on creative, spend, placement and pacing." },
  { n: "06", t: "Scale", d: "Turn one hit into a franchise. Build Creator IP with you." },
];

const TESTIMONIALS = [
  { q: "Upscale  Creators  Co. helped us connect with creators who truly matched our brand. The campaign delivered excellent engagement and real business results.", a: "Arjun Mehta", r: "Marketing Lead, Urban Threads" },
  { q: "Zero babysitting. They actually know their creators. Not a spreadsheet — a roster they've spent years building. Concept to invoice, it just moves. This is what a Premium Agency should feel like.", a: "Priya Sharma", r: "Founder, Bloom Beauty Co." },
    { q: "Upscale  Creators  Co.  built a partnership that felt strategic and effortless. Their creator selection and execution exceeded our expectations.", a: "Siya Malhotra", r: "Co-Founder, Aura Lifestyle" },
    { q: "The team understood our brand perfectly and made the campaign feel authentic. It was one of our best-performing influencer collaborations.", a: "Prapti Sharma", r: "Brand Manager, NovaTech" },
];

const FAQ = [
  { q: "What does a typical campaign cost?", a: "Entry campaigns start at ₹15k and premium always-on programs scale into crore-plus budgets. Pricing depends on creator tier, deliverables and paid amplification." },
  { q: "What industries do you work with?", a: "We've designed Campaigns for brands across Fashion, Beauty, Technology, Fitness, Lifestyle, Education, Food & beverages, Travel, Finance and\u00a0\nE-Commerce. Our Creator network allows us to build Campaigns for Businesses across a wide range of industries." },
  { q: "How do you select the right Creators for my brand?", a: "We don't believe in One-size-fits-all Influencer Marketing.\u00a0We review engagement rates, audience authenticity, content quality and professional reliability.\n\nOur focus is on creating Authentic Partnerships that drive meaningful results rather than simply choosing Creators with the largest followings." },
  { q: "Can you work with Startups as well as Established Brands?", a: "Absolutely. Whether you're a Startup launching your first product or an Established Company looking to scale your influencer marketing efforts, we create customized strategies that align with your business goals, audience and budget." },
  { q: "How fast can a Campaign go live?", a: "A Pilot plan can be shot and shipping\nwithin 7-8 days. This timeline includes Creator selection, outreach, negotiations, content planning, approvals and Campaign scheduling to ensure everything is executed smoothly." },
];

const PRICING = [
  {
    tier: "Pilot", price: "₹15,000", cadence: "per campaign", tagline: "For Brands testing the Creator waters.",
    features: ["3 curated Creators", "1 concept, 1 revision round", "Creative direction & delivery", "Performance Report", "30-day usage Rights"],
    highlight: false,
  },
  {
    tier: "Signature", price: "₹60,000", cadence: "per quarter", tagline: "Always-on Creator programs with Cultural intent.",
    features: ["12 Creators per quarter", "Strategy & narrative work", "In-house UGC production", "Paid amplification setup", "Whitelisting & 6-mo rights", "Dedicated brand lead"],
    highlight: true,
  },
  {
    tier: "Cultural", price: "On Enquiry", cadence: "Annual retainer", tagline: "Build a Creators ecosystem around your brand.",
    features: ["Bespoke roster of 20+ Creators", "Full Campaign IP with you", "Founder-led Strategy", "Original Content Series", "Global Creators Sourcing", "Quarterly Cultural Intelligence"],
    highlight: false,
  },
];

/* ---------- Utilities ---------- */

function useCountUp(target: number, inView: boolean) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 2.2, ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [target, inView]);
  return value;
}

function Stat({ s }: { s: (typeof STATS)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const v = useCountUp(s.value, inView);
  return (
    <div ref={ref} className="border-l border-white/10 pl-6 md:pl-10">
      <div className="text-hero text-5xl md:text-7xl text-foreground">
        {s.prefix ?? ""}{v}{s.suffix ?? ""}
      </div>
      <div className="mt-3 text-xs uppercase tracking-[0.24em] text-muted-foreground">{s.label}</div>
    </div>
  );
}

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 400, damping: 40, mass: 0.4 });
  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;
    const move = (e: MouseEvent) => { x.set(e.clientX - 12); y.set(e.clientY - 12); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden md:block"
    >
      <div className="h-6 w-6 rounded-full mix-blend-difference bg-white/90" />
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed left-0 top-0 z-[90] h-[2px] w-full bg-gradient-to-r from-purple via-royal to-gold"
    />
  );
}

/* ---------- Sections ---------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
      <div className={`mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-10 ${scrolled ? "glass rounded-full py-2.5 max-w-[1200px]" : ""} transition-all duration-500`}>
        <a href="#top" className="flex items-center gap-2 font-display text-sm tracking-tight">
          <span className="inline-block h-2 w-2 rounded-full bg-purple shadow-[0_0_20px_var(--purple)]" />
          <span>UPSCALE<br /><span className="text-muted-foreground">CREATORS CO.</span></span>
        </a>
        <nav className="hidden items-center gap-9 text-sm text-muted-foreground md:flex">
          {["Work", "Creators", "Services", "Process", "Journal"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <a href="#contact" className="btn-luxe !py-2.5 !px-5 text-xs">
          Start a campaign <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

const COVER_SEEDS: { name: string; credit: string }[] = [
  { name: "Pari", credit: "Fashion & Beauty · 70K · Agra" },
  { name: "Ananya", credit: "Lifestyle · 44K · Delhi" },
  { name: "Aditi Soni", credit: "Fashion & Beauty · 50K · Agra" },
  { name: "Aditi Maheshwari", credit: "Lifestyle · 32K · Delhi" },
  { name: "Manya Gupta", credit: "Fashion & Beauty · 39K · Agra" },
  { name: "Damia", credit: "Lifestyle · 25K · Delhi" },
  { name: "NANDINI", credit: "Fashion & Beauty · 36K · Agra" },
  { name: "Fawaz Nizaar", credit: "Lifestyle · 23K · Delhi" },
  { name: "Kriti", credit: "Lifestyle · 23K · Delhi" },
  { name: "Tanzil Saini", credit: "Lifestyle · 20K · Delhi" },
];

const COVERS = COVER_SEEDS.map((s, i) => {
  const match = ROSTER.find((c) => c.name.toLowerCase() === s.name.toLowerCase());
  return {
    ...s,
    vol: String(i + 1).padStart(2, "0"),
    img: match?.img ?? "",
    slug: match?.slug,
    initials: s.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase(),
  };
});

function CoverCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % COVERS.length), 5500);
    return () => clearInterval(id);
  }, [index]);

  const cover = COVERS[index];

  return (
    <>
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        animate={{ clipPath: "inset(0 0 0% 0)" }}
        transition={{ duration: 1.4, ease: [0.7, 0, 0.3, 1], delay: 0.3 }}
        className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-secondary"
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={cover.vol}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-0"
          >
            {cover.img ? (
              <img src={cover.img} alt={`${cover.name} — cover ${cover.vol}`} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-purple/50 via-royal/30 to-ink">
                <span className="font-display text-[6rem] text-bone/80">{cover.initials}</span>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
          <div className="flex items-end justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={cover.vol}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className="eyebrow !text-bone/70">Cover · Vol. {cover.vol}</div>
                <div className="mt-3 font-editorial text-3xl md:text-4xl text-bone">{cover.name}</div>
                <div className="text-sm text-bone/70">{cover.credit}</div>
              </motion.div>
            </AnimatePresence>
            <button className="glass rounded-full p-4 hover:scale-105 transition-transform" aria-label="Play showreel">
              <Play className="h-5 w-5 fill-bone text-bone" />
            </button>
          </div>

        </div>
      </motion.div>
    </>
  );
}

function Hero() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 1.08]);

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden pt-32 md:pt-40 noise">
      {/* Ambient orbs */}
      <div className="orb bg-purple/40" style={{ width: 480, height: 480, top: -80, left: -80 }} />
      <div className="orb bg-royal/30" style={{ width: 520, height: 520, bottom: -120, right: -100, animationDelay: "-6s" }} />
      <div className="orb bg-gold/20" style={{ width: 300, height: 300, top: "40%", left: "45%", animationDelay: "-3s" }} />

      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-6 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="relative z-10">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="eyebrow">
            INDIA · EST. 2025 ·&nbsp;GLOBAL<br />ROSTER
          </motion.div>

          <h1 className="mt-8 text-hero text-[clamp(3rem,10vw,9rem)] text-balance">
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }} className="block">
              India's Next
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.12, ease: [0.2, 0.8, 0.2, 1] }} className="block">
              Generation <span className="font-editorial text-gradient-luxe">Creators</span>
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.22, ease: [0.2, 0.8, 0.2, 1] }} className="block">
              Agency.
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            We Connect brands with right Creators who shape culture — not just trends. Campaigns, Content and Creator IP built at magazine standard.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }} className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#contact" className="btn-glow">Start a Campaign <ArrowUpRight className="h-4 w-4" /></a>
            <a href="#apply" className="btn-ghost-luxe">Join as Creator</a>
            <div className="ml-2 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-purple" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-purple" />
              </span>
              4 campaigns live this month
            </div>
          </motion.div>

          {/* Mini stats bar */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} className="mt-16 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-4">
            {STATS.map((s) => (
              <Stat key={s.label} s={s} />
            ))}
          </motion.div>
        </div>

        {/* Editorial photo column */}
        <motion.div style={{ y, scale }} className="relative">
          <CoverCarousel />


          {/* Floating card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="glass absolute -left-6 top-8 hidden w-52 rounded-2xl p-4 shadow-luxe md:block"
          >
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Live campaign</div>
            <div className="mt-2 font-display text-lg">Rare Beauty × Ishita</div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Reach</span>
              <span className="text-bone">4.8M / 6M</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-purple to-royal" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const row = [...BRANDS, ...BRANDS];
  return (
    <section className="relative mt-24 border-y border-white/10 py-8">
      <div className="text-center text-xs uppercase tracking-[0.24em] text-muted-foreground">
        TRUSTED BY FINEST AMBITIOUS & RETAIL BRANDS
      </div>
      <div className="relative mt-6 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
        <div className="marquee flex w-max gap-16 whitespace-nowrap px-6 font-display text-2xl md:text-3xl">
          {row.map((b, i) => (
            <span key={i} className="text-muted-foreground/70 hover:text-foreground transition-colors">{b}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Section({ id, eyebrow, title, subtitle, children }: { id?: string; eyebrow: string; title: React.ReactNode; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-4">
            <div className="eyebrow">{eyebrow}</div>
            <h2 className="mt-6 text-hero text-4xl md:text-6xl text-balance">{title}</h2>
            {subtitle && <p className="mt-6 max-w-md text-muted-foreground whitespace-pre-line">{subtitle}</p>}
          </div>
          <div className="md:col-span-8">{children}</div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <Section
      id="services"
      eyebrow="SERVICES ·\u00a0"
      title={<>What we <span className="font-editorial text-gradient-luxe">Actually do.</span></>}
      subtitle={"A full-stack Creator's Practice.\u00a0\nStrategy, casting, production, media and measurement — under one house."}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s, i) => (
          <motion.a
            key={s.title}
            href="#contact"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.04 }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-6 tilt-card"
          >
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br from-purple/30 to-royal/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative flex items-start justify-between">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <s.icon className="h-5 w-5 text-bone" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
            </div>
            <h3 className="relative mt-8 font-display text-2xl">{s.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </motion.a>
        ))}
      </div>
    </Section>
  );
}

function CreatorsGrid() {
  return (
    <section id="creators" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <div className="eyebrow">THE ROSTER · 26+</div>
            <h2 className="mt-6 text-hero text-4xl md:text-6xl text-balance">
              Creators who <span className="font-editorial text-gradient-luxe">Shape Culture.</span>&nbsp;
            </h2>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Cast for taste, consistency and audience quality. We only sign Creators we'd stake our Brand on.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CREATORS.slice(0, 4).map((c, i) => (
            <motion.div
              key={c.name}
              
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 ${i === 1 ? "md:row-span-2 md:col-start-2" : ""}`}
            >
              <Link to="/creators/$slug" params={{ slug: c.slug }} className={`block relative ${i === 1 ? "aspect-[3/4] md:aspect-[3/5]" : "aspect-[3/4]"} overflow-hidden`}>
                <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
                  <span className="glass rounded-full px-3 py-1 text-xs text-bone">{c.category}</span>
                  <Instagram className="h-4 w-4 text-bone/80" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="font-display text-xl leading-tight text-bone">{c.name}</div>
                  <div className="mt-1 text-xs text-bone/70">{c.handle} · {c.location}</div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs text-bone/80">
                    <span>{c.followers}</span>
                    <span>ER {c.engagement}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link to="/creators" className="btn-ghost-luxe">View full roster <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function ManifestoStrip() {
  return (
    <section className="relative overflow-hidden py-24 md:py-40">
      <div className="orb bg-purple/25" style={{ width: 700, height: 700, top: "-30%", left: "-10%" }} />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="eyebrow">Manifesto</div>
        <p className="mt-8 max-w-5xl text-hero text-3xl leading-[1.15] md:text-6xl text-balance">
          We don't&nbsp;<span className="text-outline">chase</span> trends.&nbsp;We build the Collaborations that become the trend, the ones people <span className="text-outline">actually</span> remember.&nbsp;
        </p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <Section
      id="process"
      eyebrow="THE PROCESS · 6 STAGES"
      title={<>From brief to <span className="font-editorial text-gradient-luxe">Cultural moment.</span></>}
      subtitle="A repeatable operating system. Every stage owned by a specialist, every deliverable held to editorial standard."
    >
      <ol className="relative border-l border-white/10">
        {PROCESS.map((p, i) => (
          <motion.li
            key={p.n}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            className="group relative pl-8 pb-10 last:pb-0"
          >
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-full bg-bone transition-all group-hover:bg-purple group-hover:shadow-[0_0_20px_var(--purple)]" />
            <div className="flex flex-wrap items-baseline gap-4">
              <span className="font-mono text-xs text-muted-foreground">{p.n}</span>
              <h3 className="font-display text-2xl md:text-3xl">{p.t}</h3>
            </div>
            <p className="mt-2 max-w-lg text-muted-foreground">{p.d}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

import workMamaearth from "@/assets/work-mamaearth.jpeg.asset.json";
import workSnitch from "@/assets/work-snitch.jpeg.asset.json";
import workCultfit from "@/assets/work-cultfit.jpeg.asset.json";
import workMokobara from "@/assets/work-mokobara.jpeg.asset.json";
import workPlum from "@/assets/work-plum.jpeg.asset.json";
import workBoat from "@/assets/work-boat.jpeg.asset.json";

const FEATURED_WORK = [
  {
    n: "01", brand: "Mamaearth", creator: "Pari", tag: "Beauty/Skincare · 4-week campaign",
    headline: "Routine, redefined.", reach: "90K–130K", eng: "3–5%", img: workMamaearth.url,
    desc: "A skincare-first series built around Pari's daily routine, shot as an editorial diary rather than a product demo. The pairing leans on her Agra-based Gen-Z audience and her credibility in beauty and skincare content.",
  },
  {
    n: "02", brand: "Snitch", creator: "Arushi Kanwar", tag: "Fashion · 3-week campaign",
    headline: "Tailored for the streets.", reach: "25K–35K", eng: "6–8%", img: workSnitch.url,
    desc: "A street-styled fashion drop translated into Arushi's own wardrobe language. Three weeks of styling films and try-on stories designed for a highly engaged Delhi lifestyle audience.",
  },
  {
    n: "03", brand: "Cult.fit", creator: "Ritika Negi", tag: "Fitness · 3-week campaign",
    headline: "Discipline, on camera.", reach: "18K–25K", eng: "6–8%", img: workCultfit.url,
    desc: "A training-log format that follows Ritika through a three-week block, unfiltered. Built for a fitness-minded Delhi following that responds to consistency over spectacle.",
  },
  {
    n: "04", brand: "Mokobara", creator: "Kriti", tag: "Travel/Lifestyle · 2-week campaign",
    headline: "Packed for the story, not just the trip.", reach: "28K–40K", eng: "6–8%", img: workMokobara.url,
    desc: "A two-week travel narrative where the luggage is a character, not a placement. Kriti's lifestyle and travel audience gets the trip first and the product second.",
  },
  {
    n: "05", brand: "Plum", creator: "Archi", tag: "Skincare · 3-week campaign",
    headline: "Ingredients you can say out loud.", reach: "14K–20K", eng: "7–9%", img: workPlum.url,
    desc: "An ingredient-literacy series in Archi's calm, explanatory voice. Short-form skincare education aimed at a small but unusually attentive following.",
  },
  {
    n: "06", brand: "Boat", creator: "Fawaz Nizaar", tag: "Tech/Audio · 2-week campaign",
    headline: "Sound you wear.", reach: "28K–40K", eng: "6–8%", img: workBoat.url,
    desc: "Audio hardware framed as a styling object across Fawaz's portrait-led feed. Two weeks of lifestyle-tech visuals rather than spec-sheet reviews.",
  },
];


type WorkItem = (typeof FEATURED_WORK)[number];

function statsFor(w: WorkItem) {
  return [
    { k: "APC", v: "Sales vs. projection", tip: "Available Post-Campaign" },
    { k: w.reach, v: "Organic reach" },
    { k: w.eng, v: "Avg. engagement" },
    { k: "85%+", v: "Audience Match" },
  ];
}

function WorkCard({ w }: { w: WorkItem }) {
  const [open, setOpen] = useState(false);
  const c = ROSTER.find((r) => r.name === w.creator);
  const stats = statsFor(w);

  return (
    <div className="pt-4">
      <div className="eyebrow">Featured work · {w.n}</div>
      <h2 className="mt-6 text-hero text-4xl md:text-6xl text-balance max-w-3xl">
        <span className="font-editorial text-gradient-luxe">{w.brand} × {w.creator}</span>
      </h2>

      <div className="mt-16 grid gap-8 md:grid-cols-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl md:col-span-7">
          <img src={w.img ?? c?.img ?? creator2} alt={`${w.brand} × ${w.creator} campaign`} loading="lazy" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-tr from-ink/60 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs">
              <Sparkles className="h-3.5 w-3.5" /> {w.tag}
            </div>
            <div className="mt-4 font-editorial text-3xl md:text-5xl text-bone max-w-lg">{w.headline}</div>
          </div>
        </div>

        <div className="md:col-span-5 md:pt-6">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((m) => (
              <div key={m.v} className="glass group relative rounded-2xl p-6">
                <div className="text-hero text-3xl md:text-4xl">{m.k}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.v}</div>
                {m.tip && (
                  <span className="pointer-events-none absolute left-4 right-4 top-2 z-10 rounded-lg bg-bone px-3 py-1.5 text-center text-[11px] font-medium text-ink opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                    {m.tip}
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="mt-8 text-muted-foreground">{w.desc}</p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-8 inline-flex items-center gap-2 text-sm text-bone hover:text-purple transition-colors"
          >
            Read the full case study <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/80 backdrop-blur-md sm:items-center sm:p-6"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-h-[92vh] w-full overflow-y-auto rounded-t-3xl p-6 sm:max-w-3xl sm:rounded-3xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="eyebrow">Featured work · {w.n}</div>
                  <div className="mt-4 font-editorial text-3xl md:text-4xl text-gradient-luxe">{w.brand} × {w.creator}</div>
                </div>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close case study" className="rounded-full border border-white/15 p-2 text-muted-foreground hover:text-bone">
                  <Plus className="h-4 w-4 rotate-45" />
                </button>
              </div>

              <div className="mt-6 font-editorial text-2xl md:text-3xl">{w.headline}</div>
              <p className="mt-4 text-muted-foreground">{w.desc}</p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {stats.map((m) => (
                  <div key={m.v} className="group relative rounded-2xl border border-white/10 p-6">
                    <div className="text-hero text-4xl md:text-5xl">{m.k}</div>
                    <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{m.v}</div>
                    {m.tip && (
                      <span className="pointer-events-none absolute left-4 right-4 top-2 z-10 rounded-lg bg-bone px-3 py-1.5 text-center text-[11px] font-medium text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
                        {m.tip}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
                <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1">
                  <Sparkles className="h-3.5 w-3.5" /> {w.tag}
                </span>
                {c && (
                  <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 hover:text-purple transition-colors">
                    <Instagram className="h-3.5 w-3.5" /> {c.handle}
                  </a>
                )}
              </div>

              <p className="mt-8 border-t border-white/10 pt-6 text-sm text-muted-foreground">
                Campaign results will be published here once this pairing goes live
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CaseStudy() {
  return (
    <section id="work" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] space-y-24 px-6 md:space-y-32 md:px-10">
        {FEATURED_WORK.map((w) => (
          <WorkCard key={w.n} w={w} />
        ))}
      </div>
    </section>
  );
}


function Testimonials() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="eyebrow">Word from the room</div>
        <h2 className="mt-6 text-hero text-4xl md:text-6xl max-w-3xl text-balance">
          What our <span className="font-editorial text-gradient-luxe">Brand Partners</span> say.
        </h2>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.a}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.05 }}
              className="glass relative rounded-3xl p-8 md:p-10"
            >
              <div className="font-editorial text-6xl leading-none text-purple/60">"</div>
              <p className="-mt-6 font-editorial text-2xl md:text-3xl leading-snug text-balance">{t.q}</p>
              <footer className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
                <div>
                  <div className="font-display">{t.a}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple to-royal" />
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Investment"
      title={<>Priced for <span className="font-editorial text-gradient-luxe">Outcomes,</span> not deliverables.</>}
      subtitle="Transparent tiers. Every Engagement is scoped to your ambition — talk to us about a bespoke program."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {PRICING.map((p, i) => (
          <motion.div
            key={p.tier}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.06 }}
            className={`relative flex flex-col rounded-3xl border p-8 ${p.highlight ? "border-purple/40 bg-gradient-to-b from-purple/10 to-transparent shadow-glow-purple" : "border-white/10 bg-card/40"}`}
          >
            {p.highlight && (
              <div className="absolute -top-3 left-8 rounded-full bg-bone px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-ink">
                Most chosen
              </div>
            )}
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{p.tier}</div>
            <div className="mt-6 text-hero text-4xl md:text-5xl">{p.price}</div>
            <div className="mt-1 text-xs text-muted-foreground">{p.cadence}</div>
            <p className="mt-4 text-sm text-muted-foreground">{p.tagline}</p>
            <ul className="mt-8 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href="#contact" className={`mt-10 ${p.highlight ? "btn-glow" : "btn-ghost-luxe"} justify-center`}>
              {p.highlight ? "Book intro Call" : "Enquire"} <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 text-xs text-muted-foreground">All prices in INR. Excludes GST and Paid Media Spend.</p>
    </Section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section
      eyebrow="Frequently asked"
      title={<>Answers, <span className="font-editorial text-gradient-luxe">Plainly said.</span></>}
    >
      <div className="divide-y divide-white/10 border-y border-white/10">
        {FAQ.map((f, i) => {
          const isOpen = open === i;
          return (
            <button
              key={f.q}
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full flex-col gap-4 py-6 text-left"
            >
              <div className="flex items-center justify-between gap-6">
                <span className="font-display text-lg md:text-xl">{f.q}</span>
                <span className="glass grid h-9 w-9 shrink-0 place-items-center rounded-full">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </div>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                className="overflow-hidden"
              >
                <p className="max-w-2xl pb-2 text-muted-foreground">{f.a}</p>
              </motion.div>
            </button>
          );
        })}
      </div>
    </Section>
  );
}

function CreatorApply() {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      ig: String(fd.get("ig") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      followers: String(fd.get("followers") ?? "").trim() || null,
      category: String(fd.get("category") ?? "").trim() || null,
      city: String(fd.get("city") ?? "").trim() || null,
      pitch: String(fd.get("pitch") ?? "").trim() || null,
    };
    setSubmitting(true);
    const { error } = await supabase.from("creator_applications").insert(payload);
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    toast.success("Application received. We'll be in touch within 2 business days.");
    form.reset();
  };
  return (
    <section id="apply" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-card/50 p-8 md:p-16 noise">
          <div className="orb bg-royal/40" style={{ width: 500, height: 500, top: "-30%", right: "-10%" }} />
          <div className="relative grid gap-12 md:grid-cols-2">
            <div>
              <div className="eyebrow">For creators</div>
              <h2 className="mt-6 text-hero text-4xl md:text-6xl text-balance">
                Think you belong <span className="font-editorial text-gradient-luxe">on the roster?</span>
              </h2>
              <p className="mt-6 max-w-md text-muted-foreground">
                We sign under only 19% of applicants. If your work has taste, consistency and a point of view — we want to see it.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-xs text-muted-foreground">
                {["Instagram · Upto 50K+", "Consistent Original Work", "Category leader", "India-based or NRI"].map((t) => (
                  <span key={t} className="rounded-full border border-white/15 px-3 py-1.5">{t}</span>
                ))}
              </div>
            </div>

            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" name="name" required />
                <Field label="Instagram handle" name="ig" placeholder="@yourhandle" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Followers" name="followers" placeholder="e.g. 120K" />
                <Field label={"NICHE\n"} name="category" placeholder="Fashion, beauty, tech…" />
                <Field label="City" name="city" />
              </div>
              <label className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">TELL US ABOUT YOUR CONTENT</label>
              <textarea
                name="pitch"
                rows={4}
                className="rounded-2xl border border-white/10 bg-background/40 p-4 text-sm outline-none transition focus:border-purple/60 focus:bg-background/60"
                placeholder="A short paragraph — voice, POV, biggest brand campaign so far."
              />
              <button disabled={submitting} className="btn-luxe mt-2 w-full justify-center disabled:opacity-60">
                {submitting ? "Submitting…" : "Submit application"} <ArrowUpRight className="h-4 w-4" />
              </button>
              <p className="text-xs text-muted-foreground">We reply within 2 business days. No mass rejection emails.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder, required }: { label: string; name: string; type?: string; placeholder?: string; required?: boolean }) {
  return (
    <label className="flex flex-col gap-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">
      {label}
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="rounded-2xl border border-white/10 bg-background/40 px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/60 focus:border-purple/60 focus:bg-background/60"
      />
    </label>
  );
}

function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const payload = {
      name: String(fd.get("name") ?? "").trim(),
      company: String(fd.get("company") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      budget: String(fd.get("budget") ?? "").trim() || null,
      industry: String(fd.get("industry") ?? "").trim() || null,
      timeline: String(fd.get("timeline") ?? "").trim() || null,
      brief: String(fd.get("brief") ?? "").trim(),
    };
    setSubmitting(true);
    const { error } = await supabase.from("campaign_briefs").insert(payload);
    setSubmitting(false);
    if (error) {
      toast.error("Something went wrong. Please try again.");
      return;
    }
    toast.success("Brief received. A senior lead will be in touch within 1 working day.");
    form.reset();
  };
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="eyebrow">CONTACT&nbsp;</div>
            <h2 className="mt-6 text-hero text-4xl md:text-6xl text-balance">
              Let's build<br />
              <span className="font-editorial text-gradient-luxe">the Next One</span>.&nbsp;
            </h2>
            <p className="mt-6 text-muted-foreground max-w-md">
              Tell us about Your brand, Your Ambition and Your Timeline. A senior lead responds within one working day.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { icon: MessageCircle, label: "WHATSAPP", value: "+91 8630950759", href: "https://wa.me/918630950759" },
                { icon: Phone, label: "CALL", value: "+91 9217415104", href: "tel:+919217415104" },
                { icon: Mail, label: "Email", value: "upscalecreatorsco@gmail.com", href: "mailto:upscalecreatorsco@gmail.com" },
                { icon: MapPin, label: "LOCATIONS", value: "Agra\u00a0 ·\u00a0 Delhi\u00a0\u00a0·\u00a0 Noida" },
                { icon: Instagram, label: "Instagram", value: "@upscalecreators.co", href: "https://instagram.com/upscalecreators.co" },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass group flex items-center justify-between rounded-2xl p-4 transition hover:border-purple/40"
                >
                  <div className="flex items-center gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                      <c.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{c.label}</div>
                      <div className="font-display">{c.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
                </a>
              ))}
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="md:col-span-7 glass relative overflow-hidden rounded-3xl p-8 md:p-10"
          >
            <div className="orb bg-purple/25" style={{ width: 400, height: 400, top: "-30%", right: "-10%" }} />
            <div className="relative grid gap-5">
              <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Campaign brief</div>
              <h3 className="font-display text-3xl">Start something remarkable.</h3>
              <div className="mt-2 grid gap-4 sm:grid-cols-2">
                <Field label="Your name" name="name" required />
                <Field label="Company" name="company" required />
                <Field label="Work email" name="email" type="email" required />
                <Field label="Budget (INR)" name="budget" placeholder="e.g. ₹15L – ₹40L" />
                <Field label="INDUSTRY" name="industry" placeholder="Beauty, fashion, tech…" />
                <Field label="Timeline" name="timeline" placeholder="Launch date" />
              </div>
              <label className="mt-2 text-xs uppercase tracking-[0.24em] text-muted-foreground">Campaign brief</label>
              <textarea
                name="brief"
                rows={5}
                required
                className="rounded-2xl border border-white/10 bg-background/40 p-4 text-sm outline-none transition focus:border-purple/60 focus:bg-background/60"
                placeholder="What you're launching, who it's for, what a win looks like."
              />
              <button disabled={submitting} className="btn-glow mt-2 w-full justify-center disabled:opacity-60">
                {submitting ? "Sending…" : "Send brief"} <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <div className="max-w-md">
            <div className="font-display text-2xl">Upscale<span className="text-muted-foreground">&nbsp;Creators Co.</span></div>
            <p className="mt-4 text-sm text-muted-foreground">
              Influence that moves Culture. A Premium Creator Agency for modern brands and India's Next generation.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol title="Studio" items={["Services", "Creators", "Work", "Journal"]} />
            <FooterCol title="Agency" items={["About", "Team", "Careers", "Press"]} />
            <FooterCol title="Social" items={["Instagram", "LinkedIn", "YouTube", "\n"]} />
          </div>
        </div>
        <div className="divider-hair mt-16" />
        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-muted-foreground md:flex-row">
          <div className="whitespace-pre-line">
            &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Agra&nbsp; ·&nbsp; Delhi&nbsp;&nbsp;·&nbsp; Noida&nbsp;{"\n\n\n\n"}
            &nbsp;© 2026 Upscale Creators Co. — All rights reserved&nbsp;&nbsp;{"\n\n"}
          </div>
        </div>

        {/* Signature type mark */}
        <div className="mt-20 select-none text-center">
          <div className="text-hero text-[14vw] leading-[0.85] text-gradient-luxe opacity-90 whitespace-pre-line">
            UPSCALING{"\n"}EVERY{"\n"}
            &nbsp; CREATOR!!&nbsp; &nbsp;
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">{title}</div>
      <ul className="mt-4 space-y-2 text-sm">
        {items.map((i) => (
          <li key={i}><a href="#" className="transition-colors hover:text-foreground text-muted-foreground/90">{i}</a></li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Page ---------- */

function Home() {
  return (
    <main className="relative bg-background text-foreground">
      <Cursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <LogoStrip />
      <Services />
      <CreatorsGrid />
      <ManifestoStrip />
      <CaseStudy />
      <Process />
      <Testimonials />
      <Pricing />
      <CreatorApply />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
