"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { SERVICES, STEPS, VALUES, REGIONS, ease, AC, POSTS, ADDRESS } from "../data";
import { Reveal, Head, Btn, Stats } from "./sections";

export function PageHero({ e, t, s, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden border-b border-champagne/15 bg-obsidian">
      <div className="arch-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(201,169,110,0.16),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="font-mono text-xs text-stone">
          <Link href="/" className="transition-colors hover:text-champagne">
            Home
          </Link>
          {crumbs.map(([l, h]) => (
            <span key={l}>
              {" "}
              /{" "}
              {h ? (
                <Link href={h} className="transition-colors hover:text-champagne">
                  {l}
                </Link>
              ) : (
                <span className="text-ivory">{l}</span>
              )}
            </span>
          ))}
        </nav>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 font-mono text-xs uppercase tracking-[0.24em] text-champagne"
        >
          {e}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="mt-3 max-w-4xl font-serif text-4xl font-semibold tracking-tight text-ivory sm:text-5xl lg:text-6xl"
        >
          {t}
        </motion.h1>
        {s && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-5 max-w-2xl text-lg leading-relaxed text-stone"
          >
            {s}
          </motion.p>
        )}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-y border-champagne/30 bg-gradient-to-r from-[#1A1612] via-[#211C15] to-[#1A1612]">
      <div className="arch-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-16">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
            Complimentary Pilot Deliverable
          </p>
          <h2 className="mt-2 max-w-xl font-serif text-3xl font-semibold text-ivory sm:text-4xl">
            See the quality for yourself with a free sample drawing.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Btn href="/contact">Get a free sample →</Btn>
        </Reveal>
      </div>
    </section>
  );
}

export function ServicesIndex() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <motion.div
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        initial="h"
        whileInView="s"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ s: { transition: { staggerChildren: 0.08 } } }}
      >
        {SERVICES.map((s, i) => (
          <motion.div
            key={s.slug}
            variants={{
              h: { opacity: 0, y: 24 },
              s: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
            }}
          >
            <Link
              href={`/services/${s.slug}`}
              className="luxury-card group block h-full rounded-2xl p-8 hover:-translate-y-1.5"
            >
              <span className="font-mono text-xs tracking-widest text-champagne">/ 0{i + 1}</span>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                {s.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{s.lead}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-champagne/20 bg-obsidian/70 px-2.5 py-1 font-mono text-[11px] text-ivory/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className={`mt-7 font-mono text-xs uppercase tracking-wider ${AC}`}>
                Explore service{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function ServiceDetail({ s }) {
  return (
    <>
      <PageHero e="Service" t={s.name} s={s.lead} crumbs={[["Services", "/services"], [s.name]]} />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-24 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Head e="What is included" t={`${s.name}, delivered to your standards.`} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {s.pts.map((p, i) => (
              <Reveal key={p} delay={i * 0.08}>
                <div className="luxury-card h-full rounded-xl p-6">
                  <span className="font-mono text-xs text-champagne">0{i + 1}</span>
                  <p className="mt-3 font-medium text-ivory">{p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.15}>
          <aside className="luxury-card rounded-2xl p-8 lg:sticky lg:top-28">
            <p className="font-mono text-xs uppercase tracking-widest text-champagne">Typical turnaround</p>
            <p className="mt-1.5 font-serif text-2xl font-semibold text-ivory">{s.tat}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-champagne">Built for</p>
            <p className="mt-1.5 text-base font-medium text-ivory">{s.who}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-widest text-champagne">Software</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {s.tools.map((t) => (
                <span
                  key={t}
                  className="rounded border border-champagne/25 bg-obsidian px-2.5 py-1 font-mono text-xs text-ivory/90"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Btn href="/contact">Request a quote →</Btn>
            </div>
          </aside>
        </Reveal>
      </section>

      <section className="border-y border-champagne/15 bg-graphite/60">
        <div className="mx-auto max-w-7xl px-5 py-24">
          <Head e="How it works" t="From brief to delivery in four steps." />
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.1}>
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                  style={{ originX: 0 }}
                  className="h-px bg-champagne"
                />
                <p className="mt-4 font-mono text-xs text-champagne">0{i + 1}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ivory">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <Head e="Related services" t="More from our studio." />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.filter((x) => x.slug !== s.slug).map((x) => (
            <Link
              key={x.slug}
              href={`/services/${x.slug}`}
              className="luxury-card flex items-center justify-between rounded-xl p-5 font-medium text-ivory transition-colors hover:text-champagne"
            >
              <span>{x.name}</span>
              <span className="text-champagne">→</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function BlogIndex() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {POSTS.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.08}>
            <Link
              href={`/blog/${p.slug}`}
              className="luxury-card group block h-full overflow-hidden rounded-2xl hover:-translate-y-1.5"
            >
              <div className="arch-grid relative h-40 bg-gradient-to-br from-[#1F1B16] via-[#151310] to-[#0C0B0A]">
                <span className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-[0.2em] text-champagne/80">
                  Journal · 0{i + 1}
                </span>
              </div>
              <div className="p-7">
                <span className={`font-mono text-xs uppercase tracking-wider ${AC}`}>{p.cat}</span>
                <h2 className="mt-2.5 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                  {p.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone">{p.ex}</p>
                <p className={`mt-5 font-mono text-xs uppercase tracking-wider ${AC}`}>
                  Read article →
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Article({ cat, title, body, tags = [], crumbs }) {
  return (
    <>
      <PageHero e={cat} t={title} crumbs={crumbs} />
      <article className="mx-auto max-w-3xl px-5 py-20 text-lg leading-relaxed text-[#D6CFC3]">
        {body.map((p, i) => (
          <Reveal key={i}>
            <p className="mb-6">{p}</p>
          </Reveal>
        ))}
        {tags.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="rounded border border-champagne/25 bg-graphite px-3 py-1 font-mono text-xs text-champagne"
              >
                {t}
              </span>
            ))}
          </div>
        )}
        <Link
          href={crumbs[0][1]}
          className={`mt-10 inline-block font-mono text-xs uppercase tracking-wider ${AC} hover:underline`}
        >
          ← Back to {crumbs[0][0]}
        </Link>
      </article>
      <CtaBand />
    </>
  );
}

export function About() {
  return (
    <>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <Head e="Who we are" t="A luxury interior & AEC engineering partner built for precision." />
        <Reveal delay={0.1}>
          <div className="space-y-5 text-lg leading-relaxed text-stone">
            <p>
              We support architects, interior designers, builders, manufacturers and developers with BIM, millwork engineering, construction drawings, 3D rendering, shop drawings and CAD conversion.
            </p>
            <p>
              Senior engineers lead every project, and each drawing set passes a three-step QA before it reaches you. We work in your software, your standards and your delivery platform.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="border-y border-champagne/15 bg-graphite/60">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-20 md:grid-cols-2">
          {[
            ["Mission", "Turn architectural complexity into clear, buildable documentation that keeps luxury projects on schedule."],
            ["Vision", "Be the most trusted technical and visualization extension of every design studio we partner with."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="luxury-card h-full rounded-2xl p-8">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">{t}</p>
                <p className="mt-4 font-serif text-2xl leading-snug text-ivory">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <Head e="Core values" t="How we work every day." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VALUES.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="luxury-card h-full rounded-xl p-7">
                <h3 className="font-serif text-2xl font-semibold text-ivory">{t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone">{d}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      <Stats />

      <section className="mx-auto max-w-7xl px-5 py-24">
        <Head e="Global presence & headquarters" t="Delivery teams across overlapping time zones." />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_1.5fr]">
          <div className="luxury-card rounded-2xl p-8">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-champagne">
              Studio Headquarters · Mumbai
            </p>
            <p className="mt-4 font-serif text-2xl font-semibold text-ivory">India Delivery HQ</p>
            <p className="mt-3 text-sm leading-relaxed text-stone">{ADDRESS}</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {REGIONS.map(([r, p]) => (
              <div key={r} className="border-l border-champagne/50 pl-4">
                <dt className="text-xs uppercase tracking-wider text-stone">{r}</dt>
                <dd className="mt-1 font-mono text-sm text-ivory">{p}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

export function Legal({ title, body }) {
  return (
    <>
      <PageHero e="Legal" t={title} crumbs={[[title]]} />
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-20 text-base leading-relaxed text-stone">
        {body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </>
  );
}
