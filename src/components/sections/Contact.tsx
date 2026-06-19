import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Instagram, Linkedin, Youtube, Facebook } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Get in touch
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] md:text-5xl">
              Tell us what's on <em className="brand-gradient-text not-italic">your mind</em>.
            </h2>
            <p className="mt-5 text-muted-foreground">
              Press, partnerships, volunteering, criticism, ideas — all of it goes to the same
              inbox. We aim to reply within 48 hours, often sooner.
            </p>

            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">She Can Foundation HQ</p>
                  <p className="text-muted-foreground">
                    2nd floor, Lotus House, FC Road, Pune 411004, India
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">hello@shecanfoundation.org</p>
                  <p className="text-muted-foreground">For partnerships: partners@…</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-lg bg-primary/15 text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-semibold">+91 20 4123 8800</p>
                  <p className="text-muted-foreground">Mon–Fri · 10am to 6pm IST</p>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Linkedin, label: "LinkedIn" },
                { icon: Youtube, label: "YouTube" },
                { icon: Facebook, label: "Facebook" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition-all hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 rounded-3xl border border-border bg-card p-7 shadow-card md:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field label="Your name" id="name" placeholder="Riya Sharma" />
              <Field label="Email" id="email" type="email" placeholder="riya@example.com" />
              <Field label="Phone (optional)" id="phone" placeholder="+91 98765 43210" />
              <div className="flex flex-col gap-2">
                <label htmlFor="topic" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  I'm writing about
                </label>
                <select
                  id="topic"
                  className="h-12 rounded-xl border border-input bg-background px-3.5 text-sm outline-none ring-ring transition focus:ring-2"
                >
                  <option>Volunteering</option>
                  <option>Partnerships</option>
                  <option>Press / media</option>
                  <option>General question</option>
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Your message
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell us a little about you and what you'd like to do together…"
                className="resize-none rounded-xl border border-input bg-background px-3.5 py-3 text-sm outline-none ring-ring transition focus:ring-2"
              />
            </div>

            <button
              type="submit"
              className="group mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:translate-y-[-2px] active:translate-y-0"
            >
              {sent ? "Thank you — we'll reply soon" : "Send message"}
              <Send className={`h-4 w-4 transition-transform ${sent ? "rotate-45" : "group-hover:translate-x-1"}`} />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  type = "text",
  placeholder,
}: {
  label: string;
  id: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className="h-12 rounded-xl border border-input bg-background px-3.5 text-sm outline-none ring-ring transition focus:ring-2"
      />
    </div>
  );
}
