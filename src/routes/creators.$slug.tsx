import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Instagram, MapPin, Sparkles, Mail } from "lucide-react";
import { CREATORS, getCreator } from "@/data/creators";

export const Route = createFileRoute("/creators/$slug")({
  loader: ({ params }) => {
    const creator = getCreator(params.slug);
    if (!creator) throw notFound();
    return { creator };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.creator;
    const title = c ? `${c.name} — ${c.category} · Upscale Creators Co.` : "Creator — Upscale Creators Co.";
    const desc = c
      ? `${c.name} (${c.handle}) — ${c.category} creator in ${c.location}. ${c.followers} followers, ${c.engagement} engagement. Book via Upscale Creators Co.`.slice(0, 158)
      : "Creator profile on Upscale Creators Co.";
    const url = c ? `https://upscalecreatorsco.lovable.app/creators/${c.slug}` : "https://upscalecreatorsco.lovable.app/creators";
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: c
        ? [
            {
              type: "application/ld+json",
              children: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Person",
                name: c.name,
                description: c.bio,
                url,
                jobTitle: `${c.category} Creator`,
                address: { "@type": "PostalAddress", addressLocality: c.location },
                sameAs: [c.instagramUrl].filter(Boolean),
              }),
            },
          ]
        : [],
    };
  },

  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center px-6">
      <div className="text-center">
        <p className="text-muted-foreground">Something went wrong.</p>
        {error instanceof Error && (
          <p className="mt-2 text-xs text-muted-foreground/60">{error.message}</p>
        )}
        <Link to="/creators" className="btn-ghost-luxe mt-6">Back to roster</Link>
      </div>
    </div>
  ),
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center px-6">
      <div className="text-center">
        <div className="eyebrow justify-center">404</div>
        <h1 className="mt-4 text-4xl font-display">Creator not found</h1>
        <p className="mt-3 text-muted-foreground">This profile isn't on the roster.</p>
        <Link to="/creators" className="btn-ghost-luxe mt-6">Back to roster</Link>
      </div>
    </div>
  ),
  component: CreatorPage,
});

function CreatorPage() {
  const { creator: c } = Route.useLoaderData();

  const related = CREATORS.filter((x) => x.slug !== c.slug && x.categories.some((n) => c.categories.includes(n))).slice(0, 3);

  return (
    <main className="relative min-h-screen bg-background">
      {/* Banner */}
      <section className="relative h-[70vh] min-h-[520px] w-full overflow-hidden">
        <img src={c.img} alt={c.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
        <div className="absolute inset-0 aurora-bg opacity-40 mix-blend-screen" />

        <div className="relative z-10 mx-auto max-w-[1400px] h-full px-6 md:px-10 flex flex-col justify-between pt-28 pb-14">
          <Link to="/creators" className="inline-flex items-center gap-2 text-sm text-bone/80 hover:text-bone">
            <ArrowLeft className="h-4 w-4" /> The Roster
          </Link>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex flex-wrap gap-2">
              {c.categories.map((n: string) => (
                <span key={n} className="glass rounded-full px-3 py-1 text-[11px] uppercase tracking-wider text-bone">{n}</span>
              ))}
            </div>
            <h1 className="mt-5 text-hero text-6xl md:text-8xl text-bone">
              {c.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-bone/80 text-sm">
              <a
                href={c.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${c.name}'s Instagram profile`}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-bone hover:bg-white/10 hover:text-bone transition"
              >
                <Instagram className="h-4 w-4" /> {c.handle}
              </a>
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4" /> {c.location}</span>
              <span>Languages · {c.languages.join(", ")}</span>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Stats strip */}
      <section className="relative mx-auto max-w-[1400px] px-6 md:px-10 -mt-14 z-20">
        <div className="glass rounded-3xl p-6 md:p-8 grid grid-cols-1 gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Followers</div>
            <div className="mt-2 font-display text-xl md:text-2xl text-bone leading-tight">{c.followers}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Engagement</div>
            <div className="mt-2 font-display text-xl md:text-2xl text-bone leading-tight">{c.engagement}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Niches</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {c.categories.map((n: string) => (
                <span key={n} className="glass rounded-full px-3 py-1.5 text-sm text-bone">{n}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About + Sidebar */}
      <section className="relative mx-auto max-w-[1400px] px-6 md:px-10 py-20 md:py-28 grid gap-10 md:grid-cols-12">
        <div className="md:col-span-8 space-y-10">
          <div>
            <h2 className="eyebrow">ABOUT</h2>
            <p className="mt-6 font-editorial text-3xl md:text-4xl leading-tight text-bone/90">
              {c.about}
            </p>
            <p className="mt-6 text-muted-foreground max-w-2xl">{c.bio}</p>
          </div>

          {c.portfolio.length > 0 && (
            <div>
              <h2 className="eyebrow">PORTFOLIO</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {c.portfolio.map((p: typeof c.portfolio[number]) => (
                  <div key={p.title} className="glass rounded-2xl p-5 tilt-card">
                    <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.brand}</div>
                    <div className="mt-3 font-display text-lg text-bone">{p.title}</div>
                    <div className="mt-4 inline-flex items-center gap-2 text-sm text-bone/80">
                      <Sparkles className="h-4 w-4" /> {p.metric}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {c.brands.length > 0 && (
            <div>
              <h2 className="eyebrow">BRAND COLLABORATIONS</h2>
              <div className="mt-6 flex flex-wrap gap-3">
                {c.brands.map((b: string) => (
                  <span key={b} className="glass rounded-full px-4 py-2 text-sm text-bone">{b}</span>
                ))}
              </div>
            </div>
          )}
        </div>


        <aside className="md:col-span-4 space-y-6">
          <div className="glass rounded-3xl p-6 md:p-8">
            <div className="eyebrow">BOOK THIS CREATOR</div>
            <h3 className="mt-4 font-display text-2xl text-bone">Start a campaign with {c.name.split(" ")[0]}</h3>
            <p className="mt-3 text-sm text-muted-foreground">
              A senior lead responds within one working day with fit, availability and a scoped proposal.
            </p>
            <Link to="/" hash="contact" className="btn-luxe mt-6 w-full">
              Book This Creator <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="mailto:hello@upscalecreators.co" className="btn-ghost-luxe mt-3 w-full">
              <Mail className="h-4 w-4" /> Email the desk
            </a>
          </div>

          <div className="glass rounded-3xl p-6 md:p-8">
            <div className="eyebrow">SOCIAL</div>
            <div className="mt-5 space-y-3 text-sm">
              <a
                href={c.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${c.name}'s Instagram profile`}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-bone/90 hover:bg-white/10 hover:text-bone transition"
              >
                <span className="inline-flex items-center gap-3"><Instagram className="h-4 w-4" /> Instagram</span>
                <span className="text-muted-foreground">@{c.socials.instagram}</span>
              </a>
            </div>

          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="relative mx-auto max-w-[1400px] px-6 md:px-10 pb-28">
          <div className="eyebrow">MORE IN {c.categories[0].toUpperCase()}</div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} to="/creators/$slug" params={{ slug: r.slug }} className="group relative overflow-hidden rounded-3xl border border-white/10 tilt-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={r.img} alt={r.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="font-display text-xl text-bone">{r.name}</div>
                    <div className="mt-1 text-xs text-bone/70">{r.handle} · {r.location}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
