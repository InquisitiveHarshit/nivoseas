"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    number: "01",
    fig: "LED",
    caption: "Efficient emitters",
    title: "Energy-efficient LED",
    body: "Every fixture uses quality LED emitters — lower running costs, longer life, and better light for your space.",
  },
  {
    number: "02",
    fig: "100%",
    caption: "Inspected before dispatch",
    title: "Quality-checked",
    body: "Each product is inspected before it leaves. No shortcuts, no compromises — only lights we'd put in our own homes.",
  },
  {
    number: "03",
    fig: "230V",
    caption: "Built for Indian supply",
    title: "Made in India",
    body: "Proudly designed and sourced for Indian conditions — voltage, climate, and the aesthetic sensibility of Indian interiors.",
  },
  {
    number: "04",
    fig: "2 yr",
    caption: "Warranty on most products",
    title: "2-Year Warranty",
    body: "Most products carry a 2-year warranty. We stand behind what we sell — and we're a WhatsApp message away.",
  },
] as const;


function WhyPlate() {
  const lead = STEPS[3];
  const rest = STEPS.slice(0, 3);
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [years, setYears] = useState(0);

  // Start everything when the block scrolls into view (once).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scroll-linked depth: photo, rings and glow drift at different speeds.
  // Transforms are set directly on the nodes (no shared CSS variable) and only while visible.
  const mediaRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return;
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      if (mediaRef.current) mediaRef.current.style.transform = `translate3d(0, ${p * -28}px, 0)`;
      if (glowRef.current) glowRef.current.style.transform = `translate3d(0, ${p * 40}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Count the warranty up to 2 once the lamp comes on.
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setYears(2);
      return;
    }
    let raf = 0;
    const start = performance.now() + 500;
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 900, 0), 1);
      setYears(Math.round(2 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <div className="why-wrap" ref={ref} data-in={inView || undefined}>
      <div ref={glowRef} className="why-glow" aria-hidden="true" />

      <div className="why-grid">
        <article className="why-lead">
          <div className="why-media-shift" ref={mediaRef} aria-hidden="true">
          <div className="why-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/decorative.webp" alt="" />
          </div>
          </div>
          <div className="why-shade" aria-hidden="true" />
          <div className="why-lead-copy">
            <p className="why-lead-cap">{lead.caption}</p>
            <p className="why-lead-fig font-display">
              <span className="why-years">{years}</span> yr
            </p>
            <p className="why-lead-body">{lead.body}</p>
            <a
              className="why-cta btn-3d btn-3d-amber text-[13px] font-medium px-5 py-2.5"
              href="https://wa.me/919990179666?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20the%202-year%20warranty."
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask about the warranty →
            </a>
          </div>
        </article>

        <div className="why-rows">
          {rest.map((s, i) => (
            <article key={s.number} className="why-row" style={{ ["--i" as string]: i }}>
              <span className="why-dot" aria-hidden="true" />
              <span className="why-row-fig font-display">{s.fig}</span>
              <div>
                <h3 className="why-row-title">{s.title}</h3>
                <p className="why-row-body">{s.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Craftsmanship() {
  return (
    <section className="why-section section-gap w-full bg-[#2A1810] px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-[520px] mb-14 lg:mb-16">
          <p className="text-[13px] uppercase tracking-[0.12em] text-[#C8782A] font-medium mb-4">
            Why Nivoseas
          </p>
          <h2 className="font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-normal leading-[1.1] tracking-[-0.005em] text-[#F3EDE4]">
            Built to last.<br />
            <em className="text-[#D9B46C]">Sold with a promise.</em>
          </h2>
        </div>

        <WhyPlate />

        {/* Bottom strip */}
        <div className="mt-14 lg:mt-16 pt-10 border-t border-[rgba(243,237,228,0.08)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-[13px] font-normal text-[rgba(243,237,228,0.5)] uppercase tracking-wider">
              Minimum order quantity
            </p>
            <p className="text-[22px] font-display font-normal text-[#F3EDE4] leading-tight">
              1 piece — no bulk order required.
            </p>
          </div>
          <a
            href="https://wa.me/919990179666"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-3d btn-3d-amber text-[13px] font-medium px-6 py-3"
          >
            Talk to us on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
