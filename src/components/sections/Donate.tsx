import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Heart, Repeat, Sparkles } from "lucide-react";

type Mode = "monthly" | "once";

const tiers: Record<Mode, {
  amount: number;
  title: string;
  blurb: string;
  perks: string[];
  highlight?: boolean;
}[]> = {
  monthly: [
    {
      amount: 500,
      title: "Sister",
      blurb: "Covers tuition for one girl for a month.",
      perks: ["Quarterly impact note", "Name in our annual letter"],
    },
    {
      amount: 1500,
      title: "Mentor",
      blurb: "Funds a livelihood toolkit + 4 mentoring hours.",
      perks: ["Monthly impact note", "Invite to community calls", "Annual report mailed"],
      highlight: true,
    },
    {
      amount: 4000,
      title: "Patron",
      blurb: "Sponsors a full scholarship + business seed.",
      perks: ["Quarterly call with founders", "Named project dedication", "Field visit invite"],
    },
  ],
  once: [
    {
      amount: 1000,
      title: "Spark",
      blurb: "School supplies for a girl for a year.",
      perks: ["Thank-you note from the girl"],
    },
    {
      amount: 5000,
      title: "Light",
      blurb: "One micro-loan, paid forward by the recipient.",
      perks: ["Story of the recipient", "Impact note 6 months later"],
      highlight: true,
    },
    {
      amount: 20000,
      title: "Lift",
      blurb: "Equips a 10-woman tailoring collective.",
      perks: ["Founders' personal call", "Plaque at the collective site"],
    },
  ],
};

export function Donate() {
  const [mode, setMode] = useState<Mode>("monthly");

  return (
    <section id="donate" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Donate
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Give what feels honest. <em className="brand-gradient-text not-italic">We&apos;ll
              spend it like it&apos;s ours.</em>
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              80G tax-exempt. Audited by Grant Thornton. You'll see the line item your
              donation funds in your next impact note — no fluff, no stock photos.
            </p>
          </div>

          {/* toggle */}
          <div className="inline-flex items-center rounded-full border border-border bg-card p-1 shadow-card">
            {(["monthly", "once"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  mode === m ? "text-primary-foreground" : "text-foreground/70"
                }`}
              >
                {mode === m && (
                  <motion.span
                    layoutId="donate-toggle"
                    className="absolute inset-0 rounded-full bg-primary shadow-glow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {m === "monthly" ? <Repeat className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                  {m === "monthly" ? "Monthly" : "One-time"}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {tiers[mode].map((t, i) => (
            <motion.article
              key={t.title}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col overflow-hidden rounded-3xl border p-7 shadow-card transition-all ${
                t.highlight
                  ? "border-primary/40 bg-card shadow-glow"
                  : "border-border bg-card"
              }`}
            >
              {t.highlight && (
                <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                  <Heart className="h-3 w-3 fill-current" /> Most chosen
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {t.title}
              </p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-display text-5xl font-semibold tracking-tight">
                  ₹{t.amount.toLocaleString("en-IN")}
                </span>
                <span className="text-sm text-muted-foreground">
                  {mode === "monthly" ? "/ month" : "one-time"}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{t.blurb}</p>

              <ul className="mt-5 space-y-2 text-sm">
                {t.perks.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                  t.highlight
                    ? "bg-primary text-primary-foreground hover:translate-y-[-2px] hover:shadow-glow"
                    : "border border-border bg-background hover:bg-muted"
                }`}
              >
                <Heart className="h-4 w-4" />
                Give ₹{t.amount.toLocaleString("en-IN")}
              </button>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground">
          Prefer UPI, NEFT or international cards? Visit{" "}
          <span className="text-foreground underline-offset-4 hover:underline">
            shecanfoundation.org/give
          </span>{" "}
          or write to give@shecanfoundation.org.
        </p>
      </div>
    </section>
  );
}
