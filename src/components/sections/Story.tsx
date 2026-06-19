import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const milestones = [
  {
    year: "2017",
    title: "A WhatsApp group becomes a foundation.",
    body:
      "Six friends pool ₹2 lakh to sponsor 14 girls' high-school fees in rural Maharashtra. The receipts are still on our wall.",
  },
  {
    year: "2019",
    title: "First livelihood collective opens in Jaipur.",
    body:
      "A small tailoring co-op of 22 women launches with seed grants and a sewing-machine loan circle.",
  },
  {
    year: "2021",
    title: "Pandemic. Pivot. Provisions.",
    body:
      "We pause programs and run a women-led rations and counselling helpline that reaches 11,400 households across four states.",
  },
  {
    year: "2023",
    title: "Educational programs cross 10,000.",
    body:
      "Scholarships, tuition centres and STEM clubs hit a milestone we honestly didn't think we'd see this soon.",
  },
  {
    year: "Today",
    title: "14 states. 27,000+ women. One question still open.",
    body:
      "What does it take to make ‘she can’ the default — not a hashtag, not a campaign, just the way things are?",
  },
];

export function Story() {
  const root = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // animate the connecting line
      gsap.fromTo(
        ".story-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 80%",
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".story-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
            },
            delay: (i % 2) * 0.05,
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="story" ref={root} className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-accent/30 to-transparent" />
      <div className="mx-auto max-w-5xl px-5">
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Our story
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
            Eight years, told as a <em className="brand-gradient-text not-italic">timeline</em> —
            not a brochure.
          </h2>
        </div>

        <div ref={trackRef} className="relative">
          {/* spine */}
          <div className="absolute left-4 top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2" />
          <div className="story-line-fill absolute left-4 top-2 bottom-2 w-px origin-top bg-primary md:left-1/2 md:-translate-x-1/2" />

          <ol className="space-y-12 md:space-y-20">
            {milestones.map((m, i) => {
              const right = i % 2 === 1;
              return (
                <li
                  key={m.year}
                  className={`story-item relative grid grid-cols-[auto_1fr] gap-5 md:grid-cols-2 md:gap-10 ${
                    right ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className={`md:${right ? "pl-10 text-left" : "pr-10 text-right"}`}>
                    <div className="rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-glow md:p-7">
                      <span className="inline-flex rounded-full bg-primary/12 px-3 py-1 text-xs font-semibold tracking-wider text-primary">
                        {m.year}
                      </span>
                      <h3 className="mt-3 font-display text-xl font-semibold leading-snug">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.body}</p>
                    </div>
                  </div>
                  {/* dot */}
                  <div className="absolute left-4 top-7 -translate-x-1/2 md:left-1/2">
                    <div className="grid h-4 w-4 place-items-center rounded-full bg-primary shadow-glow ring-4 ring-background" />
                  </div>
                  <div className="hidden md:block" />
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
