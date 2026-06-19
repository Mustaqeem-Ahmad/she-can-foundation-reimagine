import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import hero from "@/assets/hero-portrait.jpg";
import logo from "../../assets/logo.png";

const word = {
  hidden: { y: "110%", opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.9, delay: 0.1 + i * 0.07, ease: [0.2, 0.8, 0.2, 1] as const },
  }),
};

const headline = ["Every", "woman", "carries", "a", "world", "worth", "lifting."];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      {/* layered background */}
      <div className="absolute inset-0 -z-10" style={{ background: "var(--gradient-hero)" }} />
      <div className="absolute inset-0 -z-10 bg-grain opacity-60" />
      <motion.div
        aria-hidden
        className="float-slow absolute -top-24 -right-20 -z-10 h-112 w-md rounded-full bg-primary/30 blur-3xl"
      />
      <motion.div
        aria-hidden
        className="float-slow absolute -bottom-32 -left-24 -z-10 h-96 w-[24rem] rounded-full bg-accent/50 blur-3xl"
        style={{ animationDelay: "-3s" }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Women-Led Impact Organization • Est. 2017 • Transforming Lives Across India
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(2.4rem,6vw,4.8rem)] font-medium leading-none text-balance">
            {headline.map((w, i) => (
              <span
                key={i}
                className="mr-[0.25em] pb-1 inline-block overflow-hidden  align-baseline leading-none"
              >
                <motion.span
                  className={`inline-block pb-[0.05em] ${
                    w === "lifting." ? "italic brand-gradient-text pr-[0.08em]" : ""
                  }`}
                  variants={word}
                  custom={i}
                  initial="hidden"
                  animate="show"
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-6 max-w-xl text-pretty text-base text-muted-foreground md:text-lg"
          >
            She Can Foundation works alongside women in 14 Indian states—funding and seeding small
            businesses while building circles of support that outlast a single donation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#donate"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:translate-y-0.5 active:translate-y-0"
            >
              Fund a story
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#story"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-3 text-sm font-semibold backdrop-blur transition hover:bg-card"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/15 text-primary">
                <Play className="h-3.5 w-3.5 fill-current" />
              </span>
              Watch our journey
            </a>
          </motion.div>

          {/* mini stats */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.7 }}
            className="mt-12 grid max-w-md grid-cols-3 gap-6"
          >
            {[
              ["27k+", "Women supported"],
              ["140", "Villages reached"],
              ["94%", "Repayment on micro-loans"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-semibold tracking-tight">{v}</dt>
                <dd className="mt-1 text-xs text-muted-foreground">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative mx-auto aspect-4/5 w-full max-w-md"
          >
            <div className="absolute -inset-3 rounded-4xl bg-linear-to-br from-primary/30 to-accent/40 blur-2xl" />
            <div className="relative h-full overflow-hidden rounded-4xl shadow-glow ring-1 ring-foreground/5">
              <img
                src={hero}
                alt="Portrait of a woman supported by She Can Foundation"
                className="h-full w-full object-cover"
                width={1024}
                height={1280}
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/55 to-transparent p-5">
                <p className="font-display text-white/95 text-lg leading-snug">
                  “I borrowed ₹8,000. Today I employ four women from my village.”
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-white/70">
                  Meera · Tailoring co-op, Jaipur
                </p>
              </div>
            </div>
            {/* floating chip */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute -left-6 top-10 hidden rounded-2xl bg-card p-3 shadow-card md:block"
            >
              <div className="flex items-center gap-3">
                <img src={logo} alt="" className="h-9 w-9 rounded-lg" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    This month
                  </p>
                  <p className="font-display text-sm font-semibold">+312 women</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
