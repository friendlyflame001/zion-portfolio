import { createFileRoute } from "@tanstack/react-router";
import { BackToTop, Footer, Nav } from "@/components/site/chrome";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Marquee } from "@/components/site/marquee";
import { Flythrough } from "@/components/site/flythrough";
import { About, Hero, Projects, Skills } from "@/components/site/sections-work";
import { Featured } from "@/components/site/uniconnect";
import {
  Blog,
  Certifications,
  Contact,
  Services,
  Stats,
  Testimonials,
} from "@/components/site/sections-more";

const title = "Zion Oguntade — Founder, Full Stack Developer & Product Designer";
const description =
  "Portfolio of Zion Oguntade: founder of UniConnect, full stack developer and UI/UX designer building beautiful, scalable web products from Nigeria.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Zion Oguntade",
          jobTitle: "Founder, Full Stack Developer & UI/UX Designer",
          address: { "@type": "PostalAddress", addressCountry: "NG" },
          knowsAbout: ["React", "Next.js", "TypeScript", "UI/UX Design", "Brand Identity"],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  // Cursor-following glow on cards: one delegated listener sets --mx/--my on the hovered card.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>(".surface-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Flythrough />
        <Skills />
        <Featured />
        <Projects />
        <Services />
        <Testimonials />
        <Certifications />
        <Stats />
        <Blog />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
