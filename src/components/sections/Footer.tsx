import { Instagram, Linkedin, Youtube, Facebook, Heart } from "lucide-react";
import logo from "../../assets/logo.png";

const cols = [
  {
    title: "Programs",
    links: ["Scholarships", "Livelihood collectives", "STEM clubs", "Mentor network"],
  },
  {
    title: "Get involved",
    links: ["Donate", "Volunteer", "Partner with us", "Corporate giving"],
  },
  {
    title: "About",
    links: ["Our story", "Team", "Annual reports", "Press kit"],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-secondary text-secondary-foreground">
      <div className="absolute -top-32 left-1/2 z-0 h-64 w-[80%] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12">
          <div className="col-span-2 md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-primary">
                <img src={logo} alt="" className="h-10 w-10" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-semibold">She Can Foundation</span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-secondary-foreground/60">
                  Est. 2017 · Pune, India
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm text-secondary-foreground/75">
              Empowering women through long-term support, opportunity, and community. Registered NGO
              • 80G Certified • CSR-1 Eligible
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Linkedin, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition hover:bg-primary hover:border-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/55">
                {c.title}
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-secondary-foreground/85 transition hover:text-primary"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary-foreground/55">
              Newsletter
            </p>
            <p className="mt-4 text-xs text-secondary-foreground/70">
              One thoughtful note a month. No spam, ever.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 w-40 flex overflow-hidden rounded-full border border-white/15 bg-white/5 focus-within:border-primary"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-xs outline-none placeholder:text-secondary-foreground/45"
              />
              <button className="bg-primary px-3 text-xs font-semibold text-primary-foreground">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-secondary-foreground/60 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} She Can Foundation. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="h-3 w-3 fill-primary text-primary" /> by volunteers in 7
            cities.
          </p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary">
              Privacy
            </a>
            <a href="#" className="hover:text-primary">
              Terms
            </a>
            <a href="#" className="hover:text-primary">
              Code of conduct
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
