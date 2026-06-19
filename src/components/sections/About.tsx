import { motion } from "framer-motion";
import { Compass, Eye, HeartHandshake } from "lucide-react";

const pillars = [
  {
    icon: Compass,
    eyebrow: "Mission",
    title: "Open doors that stay open.",
    body:
      "We work with women in low-income communities to remove the practical barriers — fees, transport, paperwork, childcare — that quietly decide who gets to grow.",
  },
  {
    icon: Eye,
    eyebrow: "Vision",
    title: "A country where 'she can' is a given.",
    body:
      "An India where a girl's first sentence isn't 'maybe later'. Where talent decides outcomes, not gender, postcode, or family income.",
  },
  {
    icon: HeartHandshake,
    eyebrow: "Impact",
    title: "Built with women, not for them.",
    body:
      "Every program is co-designed with a local women's collective. We measure outcomes by what changes in a household — not how many leaflets we print.",
  },
];

const fade = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.2, 0.8, 0.2, 1] as const },
  }),
};

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Who we are
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Quiet, stubborn, <em className="brand-gradient-text not-italic">unfinished</em> work.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              She Can Foundation is small on purpose. We choose depth over reach —
              fewer programs, longer commitments, real names on every line of our
              annual report.
            </p>
          </motion.div>

          <div className="grid gap-5 md:col-span-7">
            {pillars.map((p, i) => (
              <motion.article
                key={p.eyebrow}
                variants={fade}
                custom={i}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                className="group relative grid grid-cols-[auto_1fr] gap-5 rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-glow md:p-7"
              >
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/12 text-primary transition-transform group-hover:scale-110 group-hover:rotate-6">
                  <p.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                    {p.eyebrow}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
