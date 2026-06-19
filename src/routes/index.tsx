import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Story } from "@/components/sections/Story";
import { Impact } from "@/components/sections/Impact";
import { Donate } from "@/components/sections/Donate";
import { Testimonials } from "@/components/sections/Testimonials";
import { Volunteer } from "@/components/sections/Volunteer";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "She Can Foundation — Empowering Every Woman, Everywhere" },
      {
        name: "description",
        content:
          "A women-led NGO funding education, livelihoods and confidence for 27,000+ women across India. Donate, volunteer or share a story.",
      },
      { property: "og:title", content: "She Can Foundation" },
      {
        property: "og:description",
        content:
          "A women-led NGO funding education, livelihoods and confidence for 27,000+ women across India.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="relative overflow-x-clip bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Story />
      <Impact />
      <Donate />
      <Testimonials />
      <Volunteer />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
