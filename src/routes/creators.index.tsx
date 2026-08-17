import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, Instagram, Search, SlidersHorizontal } from "lucide-react";
import { CREATORS, CATEGORIES } from "@/data/creators";

export const Route = createFileRoute("/creators/")({
  head: () => ({
    meta: [
      { title: "The Roster — Upscale Creators Co." },
      { name: "description", content: "Meet the 26 creators on the Upscale Creators Co. roster — fashion, beauty, tech, food, fitness and more. Search, filter and book India's most-loved voices." },
      { property: "og:title", content: "The Roster — Upscale Creators Co." },
      { property: "og:description", content: "26 hand-picked creators. Search, filter and book India's most-loved voices." },
    ],
  }),
  component: RosterPage,
});

type Sort = "az" | "followers" | "engagement";
const PAGE_SIZE = 9;

function RosterPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [sort, setSort] = useState<Sort>("followers");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    let list = CREATORS.filter((c) => {
      const matchesQ =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.handle.toLowerCase().includes(query) ||
        c.categories.some((n) => n.toLowerCase().includes(query)) ||
        c.location.toLowerCase().includes(query);
      const matchesCat = cat === "All" || c.categories.includes(cat);
      return matchesQ && matchesCat;
    });
    if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "followers") list = [...list].sort((a, b) => b.followersNum - a.followersNum);
    if (sort === "engagement") list = [...list].sort((a, b) => b.engagementNum - a.engagementNum);
    return list;
  }, [q, cat, sort]);


  const shown = filtered.slice(0, visible);

  return (
    <main className="relative min-h-screen bg-background">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] aurora-bg opacity-60" />

      <section className="relative mx-auto max-w-[1400px] px-6 md:px-10 pt-28 md:pt-36 pb-14">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-bone transition">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="eyebrow">THE ROSTER · {CREATORS.length} CREATORS</div>
            <h1 className="mt-6 text-hero text-5xl md:text-7xl text-balance">
              Creators who <span className="font-editorial text-gradient-luxe">Shape Culture.</span>
            </h1>
          </div>
          <p className="max-w-sm text-muted-foreground">
            Cast for taste, consistency and audience quality. Search, sort and shortlist — every profile is bookable.
          </p>
        </div>

        {/* Controls */}
        <div className="mt-10 glass rounded-2xl p-4 md:p-5 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_auto]">
          <label className="relative flex items-center min-w-0">
            <Search className="absolute left-4 h-4 w-4 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setVisible(PAGE_SIZE); }}
              aria-label="Search creators by name, handle, city or niche"
              placeholder="Search by name, handle, city or niche"
              className="w-full rounded-full bg-white/5 border border-white/10 pl-11 pr-4 py-3 text-sm text-bone placeholder:text-muted-foreground focus:outline-none focus:border-white/30"
            />
          </label>
          <div className="flex items-center gap-2 min-w-0">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground shrink-0" />
            <select
              aria-label="Filter creators by category"
              value={cat}
              onChange={(e) => { setCat(e.target.value); setVisible(PAGE_SIZE); }}
              className="w-full rounded-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-bone focus:outline-none focus:border-white/30"
            >
              <option value="All">All categories</option>
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <select
            aria-label="Sort creators"
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-bone focus:outline-none focus:border-white/30"
          >
            <option value="followers">Sort · Followers</option>
            <option value="engagement">Sort · Engagement</option>
            <option value="az">Sort · A–Z</option>
          </select>
        </div>

        <div className="mt-6 text-xs uppercase tracking-[0.24em] text-muted-foreground">
          Showing {shown.length} of {filtered.length}
        </div>
      </section>

      <section className="relative mx-auto max-w-[1400px] px-6 md:px-10 pb-28">
        {shown.length === 0 ? (
          <div className="glass rounded-3xl p-16 text-center text-muted-foreground">
            No creators match those filters. Try clearing the search.
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((c, i) => (
              <motion.div
                key={c.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.55, delay: (i % PAGE_SIZE) * 0.04 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-card tilt-card"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={c.img} alt={c.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-4">
                    <div className="flex flex-wrap gap-1.5">
                      {c.categories.slice(0, 2).map((n) => (
                        <span key={n} className="glass rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wider text-bone">{n}</span>
                      ))}
                      {c.categories.length > 2 && (
                        <span className="glass rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wider text-bone">+{c.categories.length - 2}</span>
                      )}
                    </div>
                    <a href={c.instagramUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} aria-label={`Open ${c.name} on Instagram`}>
                      <Instagram className="h-4 w-4 text-bone/80 hover:text-bone" />
                    </a>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="font-display text-2xl leading-tight text-bone">{c.name}</div>
                    <div className="mt-1 text-xs text-bone/70">{c.handle} · {c.location}</div>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm text-muted-foreground line-clamp-2">{c.bio}</p>
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                    <div className="glass rounded-xl px-3 py-2">
                      <div className="text-muted-foreground">Followers</div>
                      <div className="text-bone font-display text-base">{c.followers}</div>
                    </div>
                    <div className="glass rounded-xl px-3 py-2">
                      <div className="text-muted-foreground">Engagement</div>
                      <div className="text-bone font-display text-base">{c.engagement}</div>
                    </div>
                  </div>
                  <Link
                    to="/creators/$slug"
                    params={{ slug: c.slug }}
                    className="btn-ghost-luxe mt-5 w-full"
                  >
                    View Profile <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="mt-12 flex justify-center">
            <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-luxe">
              Load more <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
