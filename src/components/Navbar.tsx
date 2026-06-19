import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
// import logo from "@/assets/logo.png.asset.json";
import logo from "../assets/logo.png";

const links = [
  { href: "#about", label: "About" },
  { href: "#story", label: "Our Story" },
  { href: "#impact", label: "Impact" },
  { href: "#donate", label: "Donate" },
  { href: "#volunteer", label: "Volunteer" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "pt-2" : "pt-4"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${scrolled ? "glass shadow-soft" : "bg-transparent"} md:px-5`}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-primary shadow-glow ring-1 ring-primary/30">
            <img src={logo} alt="She Can Foundation" className="h-9 w-9 object-cover" />
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="font-display text-base font-semibold">She Can</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Foundation
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 text-sm font-medium md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-foreground/75 transition-colors hover:text-foreground after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#donate"
            className="hidden h-10 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:scale-[1.03] active:scale-95 md:inline-flex"
          >
            <Heart className="h-4 w-4 fill-current" /> Donate
          </a>
          <button
            className="md:hidden grid h-10 w-10 place-items-center rounded-full border border-border bg-card/60"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl px-4 md:hidden">
          <div className="glass shadow-soft animate-fade-in rounded-2xl p-4">
            <ul className="flex flex-col gap-1 text-sm font-medium">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#donate"
                  onClick={() => setOpen(false)}
                  className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground"
                >
                  <Heart className="h-4 w-4 fill-current" /> Donate
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
