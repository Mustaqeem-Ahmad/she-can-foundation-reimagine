import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import a1 from "@/assets/avatar-1.jpg";
import a2 from "@/assets/avatar-2.jpg";
import a3 from "@/assets/avatar-3.jpg";
import a4 from "@/assets/avatar-4.jpg";

const items = [
  {
    quote:
      "I joined the tailoring co-op with two months of rent unpaid. A year later I'm training new joiners. The Foundation didn't rescue me — they made room.",
    name: "Sunita Rao",
    role: "Co-op lead · Jaipur",
    img: a1,
  },
  {
    quote:
      "My parents wanted me to drop out after 10th. The scholarship paid the fee, but the weekly mentor call is what kept me going. I'm in my final year of B.Sc now.",
    name: "Anjali Kumari",
    role: "Scholar · Patna",
    img: a2,
  },
  {
    quote:
      "I've worked with three NGOs. She Can is the only one that asked me what the village needed before they decided what to fund. That changed everything.",
    name: "Reshma Iqbal",
    role: "Field partner · Hyderabad",
    img: a3,
  },
  {
    quote:
      "My granddaughter is the first in our family who can read English newspapers. I keep them, every Sunday, just to look at her reading aloud.",
    name: "Kamala Devi",
    role: "Grandmother of scholar · Rural MP",
    img: a4,
  },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  const next = () => setI((p) => (p + 1) % items.length);
  const prev = () => setI((p) => (p - 1 + items.length) % items.length);

  useEffect(() => {
    const t = setInterval(next, 7000);
    return () => clearInterval(t);
  }, []);

  const t = items[i];

  return (
    <section id="testimonials" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              In their words
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              The only review that <em className="brand-gradient-text not-italic">matters</em>.
            </h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              onClick={prev}
              className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card hover:bg-muted"
              aria-label="Previous"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="grid h-11 w-11 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-card md:p-12">
          <Quote className="absolute right-6 top-6 h-20 w-20 text-primary/10 md:right-10 md:h-32 md:w-32" />

          <AnimatePresence mode="wait">
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              className="grid grid-cols-1 items-center gap-8 md:grid-cols-[auto_1fr]"
            >
              <div className="relative">
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-primary/40 to-accent/40 blur-xl" />
                <img
                  src={t.img}
                  alt={t.name}
                  width={512}
                  height={512}
                  className="relative h-28 w-28 rounded-3xl object-cover ring-4 ring-background md:h-36 md:w-36"
                />
              </div>
              <div>
                <p className="font-display text-2xl leading-snug text-balance md:text-3xl">
                  “{t.quote}”
                </p>
                <p className="mt-6 font-semibold">{t.name}</p>
                <p className="text-sm text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between">
            <div className="flex gap-1.5">
              {items.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setI(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === i ? "w-8 bg-primary" : "w-2 bg-border"
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex gap-2 md:hidden">
              <button onClick={prev} className="grid h-10 w-10 place-items-center rounded-full border border-border">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button onClick={next} className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
