"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useInView, useScroll, useTransform, useMotionValue, animate } from "framer-motion";
import { BRAND, ease, AC, SERVICES, INDUSTRIES, FLOW, STEPS, MODELS, FILTERS, HUE, WORK, CASES, CASE_SLUGS, QUOTES, TOOLS, FAQS, REGIONS, ADDRESS } from "../data";

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.7, ease, delay }}
  >
    {children}
  </motion.div>
);

export const Head = ({ e, t, s }) => (
  <Reveal className="max-w-2xl">
    <p className="font-mono text-xs uppercase tracking-[0.24em] text-champagne">{e}</p>
    <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-ivory sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
      {t}
    </h2>
    {s && <p className="mt-4 text-base leading-relaxed text-stone sm:text-lg">{s}</p>}
  </Reveal>
);

export const Btn = ({ href, children, ghost }) => (
  <motion.div className="inline-block" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
    <Link
      href={href}
      className={
        ghost
          ? "group relative inline-flex min-h-[48px] items-center rounded-md border border-champagne/40 bg-white/[0.02] px-6 text-sm font-medium tracking-wide text-ivory transition-all hover:border-champagne hover:bg-champagne/10"
          : "btn-luxury inline-flex min-h-[48px] items-center rounded-md bg-champagne px-6 text-sm font-semibold tracking-wide text-obsidian shadow-lg shadow-champagne/15 transition-colors hover:bg-champagne-light"
      }
    >
      {children}
    </Link>
  </motion.div>
);

export function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {n.toLocaleString()}
      {suffix}
    </span>
  );
}

export const Marquee = ({ items }) => (
  <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
    <motion.div
      className="flex w-max gap-3"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ duration: 40, ease: "linear", repeat: Infinity }}
    >
      {[...items, ...items].map((t, i) => (
        <span
          key={i}
          className="whitespace-nowrap rounded-full border border-champagne/25 bg-graphite px-5 py-2.5 font-mono text-xs tracking-wider text-ivory/85"
        >
          {t}
        </span>
      ))}
    </motion.div>
  </div>
);

export function Sheet() {
  const d = (delay) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeInOut", delay },
  });
  return (
    <svg
      viewBox="0 0 400 300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className="w-full text-ivory/75"
      aria-hidden="true"
    >
      <motion.path d="M20 270H380" {...d(0.3)} />
      <motion.path d="M60 270V90L200 36L340 90V270" {...d(0.6)} />
      <motion.path d="M60 90H340M200 36V270M130 270V170H200V270" {...d(1)} />
      <motion.path d="M236 120h70v50h-70zM236 195h70v45h-70zM80 120h40v40H80z" {...d(1.4)} />
      <motion.path stroke="#C9A96E" d="M60 292H340M60 284v16M340 284v16" {...d(1.9)} />
      <motion.text
        x="200"
        y="288"
        textAnchor="middle"
        fill="#C9A96E"
        stroke="none"
        fontSize="10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        26′-0″ · LOD 400
      </motion.text>
    </svg>
  );
}

export const Chip = ({ children, className, delay }) => (
  <motion.div
    animate={{ y: [0, -8, 0] }}
    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay }}
    className={`absolute rounded-lg border border-champagne/30 bg-obsidian/90 px-3.5 py-2 font-mono text-[11px] text-ivory shadow-2xl backdrop-blur-md ${className}`}
  >
    {children}
  </motion.div>
);

export function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const words = "Designing Iconic Spaces with Architectural Precision.".split(" ");

  return (
    <section id="top" ref={ref} className="relative overflow-hidden border-b border-champagne/15 bg-obsidian">
      <div className="arch-grid absolute inset-0 opacity-75" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(201,169,110,0.18),transparent_55%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-28">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-champagne/30 bg-graphite/80 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-champagne"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            Bespoke Interiors &amp; AEC Engineering
          </motion.p>

          <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.06] tracking-tight text-ivory sm:text-6xl">
            {words.map((w, i) => (
              <motion.span
                key={i}
                className={`mr-3 inline-block ${i >= 4 ? "text-champagne italic" : ""}`}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.12 + i * 0.07 }}
              >
                {w}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-xl text-base leading-relaxed text-stone sm:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            {BRAND} pairs luxury interior architecture with coordinated BIM modeling, LOD 400 millwork engineering, construction drawings, photorealistic 3D rendering, and shop drawings—backed by a three-step QA on every set.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.95 }}
          >
            <Btn href="/contact">Get Free Sample Drawing →</Btn>
            <Btn href="/services" ghost>
              Explore Services ↗
            </Btn>
          </motion.div>

          <motion.ul
            className="mt-10 grid max-w-xl grid-cols-2 gap-3 text-sm text-ivory/80"
            initial="h"
            animate="s"
            variants={{ s: { transition: { staggerChildren: 0.08, delayChildren: 1.1 } } }}
          >
            {[
              "NDA on every project",
              "Fixed quote within 24 hours",
              "ISO 19650 aligned BIM",
              "Two revision rounds included",
            ].map((t) => (
              <motion.li
                key={t}
                variants={{ h: { opacity: 0, x: -12 }, s: { opacity: 1, x: 0 } }}
                className="flex items-center gap-2.5"
              >
                <span className="text-champagne">◆</span>
                {t}
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div style={{ y }} className="relative">
          <div className="luxury-card rounded-2xl p-7 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-champagne/15 pb-3 font-mono text-[11px] tracking-wider text-champagne">
              <span>SHEET A-101 · ELEVATION</span>
              <span className="text-stone">SCALE 1:50 · RVT</span>
            </div>
            <Sheet />
          </div>
          <Chip className="-left-4 top-10" delay={0}>
            Clash detected → resolved
          </Chip>
          <Chip className="-right-3 top-1/3" delay={1}>
            LOD 400 · Millwork &amp; BIM
          </Chip>
          <Chip className="-bottom-4 left-10" delay={2}>
            QA Sign-Off ✓
          </Chip>
        </motion.div>
      </div>
    </section>
  );
}

export function Stats() {
  const items = [
    [500, "+", "Projects delivered"],
    [12, "", "Countries served"],
    [48, "h", "Typical sample turnaround"],
    [98, "%", "On-time delivery"],
  ];
  return (
    <section className="border-b border-champagne/15 bg-graphite/70">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-14 md:grid-cols-4">
        {items.map(([n, s, l]) => (
          <div key={l} className="border-l border-champagne/60 pl-5">
            <div className="font-serif text-4xl font-semibold text-ivory sm:text-5xl">
              <Counter to={n} suffix={s} />
            </div>
            <div className="mt-1.5 font-mono text-xs uppercase tracking-wider text-stone">{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Industries() {
  return (
    <section id="industries" className="mx-auto max-w-7xl px-5 py-24">
      <Head
        e="Industries"
        t="Six key sectors. One source of architectural expertise."
        s="Deep experience across luxury residential, hospitality, and commercial environments where precision defines the build."
      />
      <motion.div
        className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-champagne/20 bg-champagne/15 sm:grid-cols-2 lg:grid-cols-3"
        initial="h"
        whileInView="s"
        viewport={{ once: true, amount: 0.15 }}
        variants={{ s: { transition: { staggerChildren: 0.07 } } }}
      >
        {INDUSTRIES.map(([t, d], i) => (
          <motion.div
            key={t}
            variants={{
              h: { opacity: 0, y: 20 },
              s: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
            }}
            className="bg-graphite p-8 transition-colors duration-300 hover:bg-[#1B1916]"
          >
            <span className="font-mono text-xs text-champagne">/ 0{i + 1}</span>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">{t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone">{d}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export function Services() {
  const [i, setI] = useState(0);
  const s = SERVICES[i];
  return (
    <section id="services" className="border-y border-champagne/15 bg-graphite/50">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head
          e="What we craft"
          t="Drafting, BIM and rendering built around your pipeline."
          s="One dedicated studio for every drawing and visualization your project needs, from schematic CAD to LOD 500 BIM."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[330px_1fr]">
          <div role="tablist" className="flex gap-2 overflow-x-auto lg:flex-col">
            {SERVICES.map((x, k) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={i === k}
                onClick={() => setI(k)}
                className="relative min-h-[54px] shrink-0 rounded-xl px-5 text-left text-sm font-medium text-ivory/85 transition-colors hover:text-ivory"
              >
                {i === k && (
                  <motion.span
                    layoutId="svc"
                    className="absolute inset-0 rounded-xl border border-champagne/40 bg-charcoal shadow-lg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative flex items-center gap-3.5">
                  <span className={`font-mono text-xs ${i === k ? "text-champagne" : "text-stone"}`}>
                    0{k + 1}
                  </span>
                  <span className={i === k ? "text-ivory" : "text-stone"}>{x.name}</span>
                </span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease }}
              className="luxury-card rounded-2xl p-8 sm:p-10"
            >
              <h3 className="font-serif text-3xl font-semibold text-ivory">{s.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-stone sm:text-lg">{s.lead}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.pts.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-ivory/90">
                    <span className="text-champagne">◆</span>
                    {p}
                  </li>
                ))}
              </ul>
              <dl className="mt-8 grid gap-4 border-t border-champagne/15 pt-6 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-champagne">
                    Typical turnaround
                  </dt>
                  <dd className="mt-1 font-medium text-ivory">{s.tat}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-champagne">
                    Built for
                  </dt>
                  <dd className="mt-1 font-medium text-ivory">{s.who}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.tools.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-champagne/20 bg-obsidian px-2.5 py-1 font-mono text-xs text-ivory/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Btn href={`/services/${s.slug}`}>View full service →</Btn>
                <Btn ghost href="/contact">
                  Request a quote
                </Btn>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Workflow() {
  return (
    <section className="relative overflow-hidden bg-obsidian">
      <div className="arch-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 py-24">
        <Head
          e="Modern AEC workflows"
          t="Built into every drawing we deliver."
          s="Senior CAD and BIM engineers paired with modern tooling. AI accelerates QA but never replaces human sign-off."
        />
        <motion.div
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          initial="h"
          whileInView="s"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ s: { transition: { staggerChildren: 0.09 } } }}
        >
          {FLOW.map(([t, d], i) => (
            <motion.div
              key={t}
              variants={{
                h: { opacity: 0, y: 24 },
                s: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
              }}
              whileHover={{ y: -6 }}
              className="luxury-card rounded-2xl p-7"
            >
              <span className="font-mono text-xs text-champagne">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">{t}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-stone">{d}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Compare() {
  const ref = useRef(null);
  const pos = useMotionValue(50);
  const clip = useTransform(pos, (v) => `inset(0 ${100 - v}% 0 0)`);
  const left = useTransform(pos, (v) => `${v}%`);
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    pos.set(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };
  const key = (e) => {
    if (e.key === "ArrowLeft") pos.set(Math.max(0, pos.get() - 5));
    if (e.key === "ArrowRight") pos.set(Math.min(100, pos.get() + 5));
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-24">
      <Head
        e="CAD → 3D render"
        t="Drag to see the transformation."
        s="The technical CAD elevation on the left. The warm luxury interior visualization, three days later, on the right."
      />
      <Reveal delay={0.1}>
        <div
          ref={ref}
          className="relative mt-10 aspect-[16/9] touch-none select-none overflow-hidden rounded-2xl border border-champagne/30 shadow-2xl"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            move(e);
          }}
          onPointerMove={(e) => e.buttons && move(e)}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#3D2E20] via-[#6B5138] to-[#C9A96E]">
            <div className="absolute bottom-0 left-[15%] h-[58%] w-[70%] rounded-t-lg bg-[#F4EFE6]/90 shadow-2xl" />
            <div className="absolute bottom-0 left-[28%] h-[28%] w-[16%] bg-[#261D15]/85" />
            <span className="absolute right-4 top-4 rounded border border-champagne/30 bg-obsidian/85 px-3 py-1 font-mono text-xs text-champagne backdrop-blur">
              Luxury Render · Day +3
            </span>
          </div>

          <motion.div
            style={{ clipPath: clip }}
            className="arch-grid absolute inset-0 bg-[#0D0C0A]"
          >
            <svg
              viewBox="0 0 400 225"
              className="absolute inset-0 h-full w-full text-champagne/80"
              fill="none"
              stroke="currentColor"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M60 225V100H340V225M60 100L200 40L340 100M112 225V160H176V225M240 130h60v40h-60z" />
            </svg>
            <span className="absolute left-4 top-4 rounded border border-champagne/30 bg-obsidian/90 px-3 py-1 font-mono text-xs text-ivory">
              CAD Wireframe · Day 0
            </span>
          </motion.div>

          <motion.div style={{ left }} className="absolute inset-y-0 -ml-px w-0.5 bg-champagne">
            <button
              aria-label="Comparison slider. Use left and right arrow keys."
              onKeyDown={key}
              className="absolute top-1/2 -ml-[22px] h-11 w-11 -translate-y-1/2 cursor-ew-resize rounded-full border border-ivory/30 bg-champagne font-bold text-obsidian shadow-xl"
            >
              ⇆
            </button>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="border-y border-champagne/15 bg-graphite/60">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head e="How we work" t="A four-step methodology built to protect your deadlines." />
        <div className="mt-12 grid gap-8 md:grid-cols-4">
          {STEPS.map(([t, d, b], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                style={{ originX: 0 }}
                className="h-px bg-champagne"
              />
              <div className="mt-4 flex justify-between font-mono text-xs text-champagne">
                <span>0{i + 1}</span>
                <span className="text-stone">{b}</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">{d}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-20">
          <Head e="Engagement models" t="Three ways to partner. Pick what fits." />
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {MODELS.map(([t, d, tag, pts], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className={`h-full rounded-2xl p-8 ${
                  i === 0
                    ? "border border-champagne bg-gradient-to-b from-[#1E1A14] to-obsidian shadow-2xl shadow-champagne/10"
                    : "luxury-card"
                }`}
              >
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${
                    i === 0
                      ? "bg-champagne text-obsidian font-semibold"
                      : "border border-champagne/30 text-champagne"
                  }`}
                >
                  {tag}
                </span>
                <h3 className="mt-5 font-serif text-3xl font-semibold text-ivory">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{d}</p>
                <ul className="mt-6 space-y-2.5 text-sm text-ivory/90">
                  {pts.map((p) => (
                    <li key={p}>
                      <span className="mr-2.5 text-champagne">◆</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Work() {
  const [f, setF] = useState("All");
  const list = WORK.filter((w) => f === "All" || w[0] === f);
  return (
    <section id="work" className="mx-auto max-w-7xl px-5 py-24">
      <Head
        e="Selected portfolio"
        t="Curated executions across millwork, BIM, drawings and rendering."
        s="A selection of recent residential, hospitality, and commercial deliverables."
      />
      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((x) => (
          <button
            key={x}
            onClick={() => setF(x)}
            className={`relative min-h-[44px] rounded-full px-5 font-mono text-xs uppercase tracking-wider transition-colors ${
              f === x ? "text-obsidian font-semibold" : "text-stone hover:text-ivory"
            }`}
          >
            {f === x && (
              <motion.span
                layoutId="pf"
                className="absolute inset-0 rounded-full bg-champagne"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative">{x}</span>
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map(([c, t, m]) => (
            <motion.article
              layout
              key={t}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, ease }}
              whileHover="h"
              className="luxury-card group overflow-hidden rounded-2xl"
            >
              <motion.div
                variants={{ h: { scale: 1.05 } }}
                transition={{ duration: 0.6, ease }}
                className="aspect-[4/3] origin-center"
                style={{
                  background: `linear-gradient(135deg, #171512 0%, ${HUE[c]}55 100%), repeating-linear-gradient(0deg, transparent 0 27px, rgba(201,169,110,0.14) 27px 28px)`,
                }}
              />
              <div className="relative bg-graphite p-6">
                <span className={`font-mono text-[11px] uppercase tracking-widest ${AC}`}>{c}</span>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory">{t}</h3>
                <p className="mt-1 font-mono text-xs text-stone">{m}</p>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export function Proof() {
  const [q, setQ] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setQ((v) => (v + 1) % QUOTES.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="insights" className="border-y border-champagne/15 bg-graphite/50">
      <div className="mx-auto max-w-7xl px-5 py-24">
        <Head e="Case studies" t="Results our clients can measure." />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {CASES.map(([k, t, d, tg], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <Link
                href={`/case-studies/${CASE_SLUGS[i]}`}
                className="luxury-card group block h-full rounded-2xl p-8 hover:-translate-y-1.5"
              >
                <span className={`font-mono text-xs uppercase tracking-widest ${AC}`}>{k}</span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                  {t}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone">{d}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tg.map((x) => (
                    <span
                      key={x}
                      className="rounded border border-champagne/20 bg-obsidian px-2.5 py-1 font-mono text-xs text-ivory/80"
                    >
                      {x}
                    </span>
                  ))}
                </div>
                <p className={`mt-6 font-mono text-xs uppercase tracking-wider ${AC}`}>
                  Read case study →
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="luxury-card mt-16 rounded-2xl p-10 text-center sm:p-14">
          <AnimatePresence mode="wait">
            <motion.figure
              key={q}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="mx-auto max-w-3xl"
            >
              <blockquote className="font-serif text-2xl italic leading-relaxed text-ivory sm:text-3xl">
                “{QUOTES[q][0]}”
              </blockquote>
              <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest text-champagne">
                {QUOTES[q][1]} · <span className="text-stone">{QUOTES[q][2]}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          <div className="mt-8 flex justify-center gap-2">
            {QUOTES.map((_, k) => (
              <button
                key={k}
                aria-label={`Testimonial ${k + 1}`}
                onClick={() => setQ(k)}
                className="flex h-11 w-8 items-center justify-center"
              >
                <motion.span
                  animate={{
                    width: q === k ? 28 : 8,
                    backgroundColor: q === k ? "#C9A96E" : "#44403C",
                  }}
                  className="h-1.5 rounded-full"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Tools() {
  return (
    <section className="overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-5">
        <Head
          e="Tooling"
          t="We work in the tools you already use."
          s="Same stack as your in-house studio. No retooling, no format gymnastics."
        />
      </div>
      <div className="mt-10">
        <Marquee items={TOOLS} />
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="border-t border-champagne/15 bg-graphite/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr]">
        <Head
          e="FAQ"
          t="The questions most teams ask first."
          s="Cannot find your answer? Our senior team replies within one business day."
        />
        <div className="divide-y divide-champagne/15 border-y border-champagne/15">
          {FAQS.map(([q, a], i) => (
            <div key={q}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
                className="flex min-h-[64px] w-full items-center justify-between py-4 text-left font-serif text-xl font-medium text-ivory transition-colors hover:text-champagne"
              >
                {q}
                <motion.span
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="ml-4 font-sans text-2xl text-champagne"
                >
                  +
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-sm leading-relaxed text-stone">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const fc =
    "mt-1.5 min-h-[46px] w-full rounded-md border border-champagne/25 bg-obsidian/90 px-3.5 text-sm text-ivory placeholder:text-stone/50 focus:border-champagne focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-champagne/20 bg-obsidian">
      <div className="arch-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,169,110,0.14),transparent_50%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2">
        <div>
          <Head
            e="Start with a free sample"
            t="Send a redline, a sketch or a sample CD page."
            s="We return a deliverable in your standards so you can judge quality before you commit. Every inquiry goes to a senior technician. NDA on request."
          />

          <div className="luxury-card mt-8 rounded-2xl p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-champagne">
              Studio Headquarters · Mumbai
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-ivory/90">{ADDRESS}</p>
          </div>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {REGIONS.map(([r, p]) => (
              <div key={r} className="border-l border-champagne/50 pl-4">
                <dt className="text-xs uppercase tracking-wider text-stone">{r}</dt>
                <dd className="mt-1 font-mono text-sm text-ivory">{p}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Reveal delay={0.1}>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="luxury-card rounded-2xl p-10 text-center"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-champagne">
                  Request Received
                </p>
                <p className="mt-3 font-serif text-3xl text-ivory">
                  Thank you. A senior technician will reply within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="f"
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="luxury-card space-y-4 rounded-2xl p-8 shadow-2xl"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                    Full name *
                    <input required className={fc} placeholder="Your name" />
                  </label>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                    Work email *
                    <input required type="email" className={fc} placeholder="name@studio.com" />
                  </label>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                    Company
                    <input className={fc} placeholder="Studio or firm" />
                  </label>
                  <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                    Phone
                    <input type="tel" className={fc} placeholder="+91 / +1" />
                  </label>
                </div>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                  Service *
                  <select required className={fc}>
                    {SERVICES.map((s) => (
                      <option key={s.id} className="bg-obsidian text-ivory">
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block font-mono text-[11px] uppercase tracking-wider text-stone">
                  Project details
                  <textarea
                    rows={4}
                    className={fc + " py-3"}
                    placeholder="Tell us about your project scope, LOD requirements, or timeline..."
                  />
                </label>
                <label className="flex min-h-[44px] items-center gap-3 text-sm text-stone">
                  <input type="checkbox" className="h-4 w-4 accent-champagne" />
                  Please send an NDA before I share files
                </label>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-luxury min-h-[52px] w-full rounded-md bg-champagne font-semibold tracking-wide text-obsidian transition-colors hover:bg-champagne-light"
                >
                  Request My Free Sample →
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
