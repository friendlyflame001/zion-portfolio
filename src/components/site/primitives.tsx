import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Scroll reveal that is safe for first paint: server HTML and anything already on
 * screen stay visible. Only elements below the fold are hidden after hydration and
 * eased in as they enter the viewport. No JavaScript or reduced motion = just visible.
 */
export function useReveal<T extends HTMLElement>(delay = 0, y = 28): RefObject<T | null> {
  const ref = useRef<T>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.style.setProperty("--reveal-y", `${y}px`);
    el.style.setProperty("--reveal-delay", `${delay}s`);
    el.classList.add("reveal-pending");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        el.classList.remove("reveal-pending");
        el.classList.add("is-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("reveal-pending");
    };
  }, [delay, y, reduce]);

  return ref;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useReveal<HTMLDivElement>(delay, y);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Stable controls retain their position under the pointer. */
export function Magnetic({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  return <span className={cn("inline-block", className)}>{children}</span>;
}

/** Counts up once when scrolled into view. Server and first paint show the final value. */
export function Counter({ to, suffix = "" }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(Math.round(v)),
      onComplete: () => setValue(to),
    });
    return () => {
      controls.stop();
      setValue(to);
    };
  }, [inView, reduce, to]);

  return (
    <span ref={ref}>
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/** Section heading block with eyebrow label. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal
      className={cn("section-heading max-w-3xl", align === "center" && "mx-auto text-center")}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="mt-5 text-4xl leading-[1.05] font-semibold text-balance sm:text-5xl">
        {title.split(" ").map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="word">
              <span style={{ transitionDelay: `${0.12 + i * 0.045}s` }}>{word}</span>
            </span>{" "}
          </span>
        ))}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

/** Glassy container used across cards. */
export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div className={cn("surface-card glass rounded-2xl", hover && "card-hover", className)}>
      {children}
    </div>
  );
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary/60 px-3.5 py-1.5 text-[13px] text-muted-foreground">
      {children}
    </span>
  );
}
