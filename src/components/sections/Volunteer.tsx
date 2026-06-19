import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Users, Award, Globe2 } from "lucide-react";

const benefits = [
  {
    icon: Clock,
    title: "4 hours / week, on your time",
    body: "Most volunteer roles are remote. Pick what fits your week — we'll match you, not the other way around.",
  },
  {
    icon: Users,
    title: "Mentor 1:1, not webinars",
    body: "You'll be paired with one woman or girl for at least six months. Real relationships, real outcomes.",
  },
  {
    icon: Award,
    title: "Skills that travel",
    body: "Storytelling, fundraising, M&E, product — pick a track and earn a recommendation from our team.",
  },
  {
    icon: Globe2,
    title: "Anywhere in the world",
    body: "We have volunteers in 11 countries. If you have wifi and an hour, we have work that matters.",
  },
];

export function Volunteer() {
  return (
    <section id="volunteer" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-8 shadow-card md:p-14">
          <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
                Volunteer
              </p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
                Time is the most <em className="brand-gradient-text not-italic">honest</em> donation.
              </h2>
              <p className="mt-5 text-muted-foreground">
                We don't need an army. We need 200 people who'll show up every Tuesday for a year.
                If that sounds like you — apply, and tell us what you can actually offer.
              </p>
              <a
                href="#contact"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:translate-y-[-2px]"
              >
                Apply to volunteer
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </a>
            </div>

            <ul className="grid grid-cols-1 gap-4 md:col-span-7 sm:grid-cols-2">
              {benefits.map((b, i) => (
                <motion.li
                  key={b.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-2xl border border-border bg-background/60 p-5 backdrop-blur transition-all hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/15 text-primary transition-transform group-hover:scale-110">
                    <b.icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{b.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{b.body}</p>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
