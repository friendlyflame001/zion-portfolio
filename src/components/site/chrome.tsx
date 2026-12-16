import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUp, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./primitives";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Skills", href: "#skills" },
  { label: "UniConnect", href: "#uniconnect" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const targets = NAV.map((n) => document.querySelector(n.href)).filter(
      (el): el is Element => el !== null,
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(`#${e.target.id}`);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary"
        className={cn(
          "site-nav mx-auto flex max-w-7xl items-center justify-between py-5 transition-colors",
          scrolled ? "nav-scrolled" : "",
        )}
      >
        <a href="#top" className="font-display text-sm font-semibold tracking-tight">
          Zion<span className="text-gradient">.</span>
          <span className="text-muted-foreground"> Oguntade</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={current === item.href ? "true" : undefined}
                className={cn(
                  "nav-link rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary/60 hover:text-foreground",
                  current === item.href && "nav-link-active",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:inline-block">
            <a
              href="#contact"
              className="rounded-xl aurora px-5 py-2.5 text-[15px] font-medium text-primary-foreground shadow-[var(--shadow-elevate)] transition-colors hover:bg-foreground"
            >
              Let's talk
            </a>
          </Magnetic>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
            }}
            className="grid size-11 place-items-center rounded-xl border border-border text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <span aria-hidden className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />

      <AnimatePresence>
        {open ? (
          <motion.div
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setOpen(false);
                document
                  .querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')
                  ?.focus();
              }
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            id="mobile-navigation"
            className="mobile-navigation glass mx-auto mb-3 max-w-7xl p-3 lg:hidden"
          >
            <ul className="grid gap-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="glass fixed right-5 bottom-5 z-50 grid size-12 place-items-center rounded-full text-foreground transition-colors hover:text-accent"
        >
          <ArrowUp className="size-5" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto max-w-7xl px-6 pt-14 pb-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <p className="text-[15px] text-muted-foreground">
            © {new Date().getFullYear()} Zion Oguntade. Designed & built in Nigeria.
          </p>
          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-[15px] text-muted-foreground"
          >
            <a href="#about" className="transition-colors hover:text-foreground">
              About
            </a>
            <a href="#uniconnect" className="transition-colors hover:text-foreground">
              UniConnect
            </a>
            <a href="#work" className="transition-colors hover:text-foreground">
              Work
            </a>
            <a href="#services" className="transition-colors hover:text-foreground">
              Services
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/friendlyflame001"
              aria-label="GitHub"
              className="footer-icon"
            >
              <Github className="size-[18px]" />
            </a>
            <a
              href="http://www.linkedin.com/in/stephenoguntadeayziora"
              aria-label="LinkedIn"
              className="footer-icon"
            >
              <Linkedin className="size-[18px]" />
            </a>
            <a href="mailto:hello@zionoguntade.com" aria-label="Email" className="footer-icon">
              <Mail className="size-[18px]" />
            </a>
          </div>
        </div>
      </div>
      <p aria-hidden className="footer-wordmark">
        Zion <em>Oguntade</em>
      </p>
    </footer>
  );
}
