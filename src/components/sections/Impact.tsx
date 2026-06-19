import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

type Stat = { value: number; suffix?: string; label: string; sub: string };

const stats: Stat[] = [
  { value: 27340, label: "Women directly supported", sub: "Across 14 states since 2017" },
  { value: 11200, label: "Girls in school today", sub: "Through fee aid + tuition centres" },
  { value: 384, suffix: "+", label: "Micro-businesses seeded", sub: "94% still trading after year 2" },
  { value: 140, label: "Villages we work in", sub: "Co-led with local women's collectives" },
];

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const dur = 1800;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {n.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-ink)" }} />
      <div className="absolute inset-0 -z-10 bg-grain opacity-30" />
      <div className="absolute -right-32 top-10 -z-10 h-96 w-96 rounded-full bg-primary/30 blur-3xl" />

      <div className="mx-auto max-w-6xl px-5 text-secondary-foreground">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary-glow">
              Impact, audited
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Numbers we are <em className="brand-gradient-text not-italic">proud</em> of, and
              ones we are not.
            </h2>
          </div>
          <p className="md:col-span-5 text-secondary-foreground/75">
            Every figure below is reconciled with our FY24 audit. The ones still missing —
            because we haven't earned them yet — are at the bottom in honest grey.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all hover:bg-white/[0.07]"
            >
              <div className="font-display text-4xl font-semibold leading-none tracking-tight md:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-3 text-sm font-medium">{s.label}</p>
              <p className="mt-1 text-xs text-secondary-foreground/60">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 text-xs text-secondary-foreground/55">
          <span className="rounded-full border border-white/15 px-3 py-1">
            Still working on it · STEM scholarships under 18% target
          </span>
          <span className="rounded-full border border-white/15 px-3 py-1">
            On the to-do list · Northeast India presence
          </span>
        </div>
      </div>
    </section>
  );
}
