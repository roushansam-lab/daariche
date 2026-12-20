"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { BRAND, SERVICES, INDUSTRIES, ADDRESS } from "../data";
import { Btn } from "./sections";

const NAV = [
  ["Industries", "/industries"],
  ["Process", "/process"],
  ["Portfolio", "/portfolio"],
  ["Insights", "/blog"],
  ["About", "/about"],
  ["FAQ", "/faq"],
];

function TopBar() {
  return (
    <div className="hidden border-b border-champagne/15 bg-[#080706] text-xs text-stone md:block">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5">
        <span className="font-mono text-[11px] tracking-wider uppercase">
          Mumbai HQ · US · UK · Canada · Australia · Middle East &nbsp;|&nbsp; Bespoke Interiors &amp; Architectural Precision
        </span>
        <span className="flex gap-6 font-mono text-[11px]">
          <a href="mailto:hello@example.com" className="transition-colors hover:text-champagne">
            hello@example.com
          </a>
          <a href="tel:+10000000000" className="transition-colors hover:text-champagne">
            +1 000 000 0000
          </a>
        </span>
      </div>
    </div>
  );
}

function Nav() {
  const path = usePathname() || "/";
  const [mega, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const on = (h) => path === h || path.startsWith(h + "/");
  const lk = (h) =>
    `group relative inline-flex min-h-[44px] items-center text-sm tracking-wide transition-colors ${
      on(h) ? "text-champagne" : "text-ivory/80 hover:text-ivory"
    }`;
  const ul = (h) => (
    <span
      className={`absolute inset-x-0 bottom-2 h-px origin-left bg-champagne transition-transform duration-300 ${
        on(h) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
      }`}
    />
  );
  const close = () => {
    setMega(false);
    setMenu(false);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-champagne/15 bg-obsidian/90 text-ivory backdrop-blur-xl"
      onMouseLeave={() => setMega(false)}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link href="/" onClick={close} className="group flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded border border-champagne/40 bg-graphite font-serif text-lg font-semibold text-champagne transition-colors group-hover:border-champagne">
            A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-wide text-ivory">
              {BRAND}
              <span className="text-champagne">.</span>
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-stone">
              Interiors &amp; AEC Studio
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          <Link
            href="/services"
            onClick={close}
            onMouseEnter={() => setMega(true)}
            onFocus={() => setMega(true)}
            className={lk("/services")}
          >
            Services ▾{ul("/services")}
          </Link>
          {NAV.map(([l, h]) => (
            <Link key={h} href={h} onClick={close} className={lk(h)}>
              {l}
              {ul(h)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Btn href="/contact">Free Sample →</Btn>
          </div>
          <button
            className="min-h-[44px] min-w-[44px] rounded border border-champagne/25 text-xl text-ivory lg:hidden"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? "✕" : "☰"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mega && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full hidden border-b border-champagne/20 bg-obsidian/95 backdrop-blur-2xl lg:block"
          >
            <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3 p-6">
              {SERVICES.map((s, idx) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={close}
                  className="group rounded-xl border border-transparent p-4 transition-all hover:border-champagne/30 hover:bg-graphite"
                >
                  <div className="flex items-center gap-2 font-mono text-[11px] text-champagne">
                    <span>0{idx + 1}</span>
                    <span className="h-px w-4 bg-champagne/40" />
                  </div>
                  <div className="mt-1.5 font-serif text-lg font-semibold text-ivory group-hover:text-champagne">
                    {s.name}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-stone">{s.lead}</div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {menu && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            className="overflow-hidden border-t border-champagne/15 bg-obsidian lg:hidden"
          >
            <div className="flex flex-col px-5 pb-6 pt-2">
              {[["Services", "/services"], ...NAV, ["Contact", "/contact"]].map(([l, h]) => (
                <Link
                  key={h}
                  href={h}
                  onClick={close}
                  className={`flex min-h-[48px] items-center border-b border-white/10 text-sm ${
                    on(h) ? "text-champagne" : "text-ivory/85"
                  }`}
                >
                  {l}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  const cols = [
    ["Services", SERVICES.map((s) => [s.name, `/services/${s.slug}`])],
    ["Industries", INDUSTRIES.map((x) => [x[0], "/industries"])],
    [
      "Studio",
      [
        ["About us", "/about"],
        ["Process", "/process"],
        ["Portfolio", "/portfolio"],
        ["Case studies", "/case-studies"],
        ["Insights", "/blog"],
        ["FAQ", "/faq"],
        ["Contact", "/contact"],
      ],
    ],
  ];

  return (
    <footer className="border-t border-champagne/20 bg-[#080706] text-stone">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif text-2xl font-semibold text-ivory">
            {BRAND}
            <span className="text-champagne">.</span>
          </p>
          <p className="mt-3 text-sm leading-relaxed text-stone">
            Luxury interior architecture, bespoke millwork engineering, BIM modeling, and photorealistic 3D rendering for global design and construction teams.
          </p>
          <div className="mt-6 rounded-xl border border-champagne/20 bg-graphite/70 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-champagne">
              Studio Headquarters
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ivory/85">{ADDRESS}</p>
          </div>
        </div>

        {cols.map(([h, l]) => (
          <div key={h}>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-champagne">{h}</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {l.map(([n, href]) => (
                <li key={n}>
                  <Link href={href} className="transition-colors hover:text-ivory">
                    {n}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 px-5 py-6 text-xs text-stone/80 mx-auto max-w-7xl">
        <span>© 2026 {BRAND}. All rights reserved.</span>
        <div className="flex gap-6">
          <Link href="/privacy-policy" className="transition-colors hover:text-champagne">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-champagne">
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default function Shell({ children }) {
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[70] bg-champagne p-3 text-obsidian focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <motion.div
        style={{ scaleX: sx, originX: 0 }}
        className="fixed inset-x-0 top-0 z-[60] h-[2px] bg-champagne"
      />
      <TopBar />
      <Nav />
      <main id="main">{children}</main>
      <Footer />
    </MotionConfig>
  );
}
