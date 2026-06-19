import { motion } from "framer-motion";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";

const items = [
  { src: g1, caption: "Self-help group · Bhopal, March 2024", span: "md:col-span-2 md:row-span-2" },
  { src: g2, caption: "Tailoring co-op · Jaipur", span: "" },
  { src: g3, caption: "Scholarship cohort · Bihar", span: "md:row-span-2" },
  { src: g4, caption: "Mentor circle · Pune", span: "" },
  { src: g5, caption: "Micro-grant recipient · Lucknow", span: "md:col-span-2" },
  { src: g6, caption: "Classroom moment · Bundelkhand", span: "" },
];

export function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              In the field
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Real days. <em className="brand-gradient-text not-italic">Real faces.</em> No stock.
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
            Every photograph here was taken with consent. Names are shared only when the
            woman or girl asked us to share them.
          </p>
        </div>

        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {items.map((it, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              className={`group relative overflow-hidden rounded-2xl shadow-card ring-1 ring-border ${it.span}`}
            >
              <img
                src={it.src}
                alt={it.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-xs font-medium text-white/90 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {it.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
