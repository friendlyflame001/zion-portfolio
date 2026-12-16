import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { TIMELINE } from "./sections-more";
import { usePointerTilt } from "./primitives";
import { cn } from "@/lib/utils";

/** Oldest first, so the flight moves forward in time. */
const CHAPTERS = [...TIMELINE].reverse();
const N = CHAPTERS.length;
/** Distance between chapters along the z axis, in px. */
const DEPTH = 760;
const RINGS = Array.from({ length: N + 2 }, (_, i) => (i + 0.5) * DEPTH);

/** Fades an object in as the camera approaches it and out as it flies past. */
function useFade(camera: MotionValue<number>, at: number, peak = 1) {
  return useTransform(
    camera,
    [at - 2.4 * DEPTH, at - 1.2 * DEPTH, at - 0.15 * DEPTH, at + 0.1 * DEPTH, at + 0.42 * DEPTH],
    [0, 0.3 * peak, peak, peak, 0],
  );
}

type Chapter = (typeof CHAPTERS)[number];

function ChapterBody({ chapter, index }: { chapter: Chapter; index: number }) {
  return (
    <>
      <span className="flight-num" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <p className="flight-years">{chapter.year}</p>
      <h3>{chapter.role}</h3>
      <p className="flight-org">{chapter.org}</p>
      <p className="flight-copy">{chapter.copy}</p>
      <p className="flight-foot">
        Chapter {index + 1} of {N}
      </p>
    </>
  );
}

function Card({
  chapter,
  index,
  camera,
}: {
  chapter: Chapter;
  index: number;
  camera: MotionValue<number>;
}) {
  const at = index * DEPTH;
  const opacity = useFade(camera, at);
  return (
    <motion.article className="flight-card" style={{ z: -at, opacity }}>
      <div className="flight-card-inner" style={{ "--par": index % 2 === 0 ? -1 : 1 } as never}>
        <ChapterBody chapter={chapter} index={index} />
      </div>
    </motion.article>
  );
}

function Ring({ at, camera }: { at: number; camera: MotionValue<number> }) {
  const opacity = useFade(camera, at, 0.5);
  return <motion.div aria-hidden className="flight-ring" style={{ z: -at, opacity }} />;
}

/**
 * A scroll-driven 3D flight through the career: each chapter is a plane at its own
 * depth and scrolling moves the camera forward through them. Reduced motion gets a
 * flat list of the same chapters (the switch is CSS only, so there is no hydration drift).
 */
export function Flythrough() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const camera = useTransform(scrollYProgress, [0, 1], [0, (N - 1) * DEPTH]);
  const floor = useTransform(scrollYProgress, [0, 1], [0, 1800]);
  const sixY = useTransform(scrollYProgress, [0, 1], ["10%", "-16%"]);
  const sixScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.15]);
  // Derived from the camera (not scroll progress directly) so Motion keeps it on the JS path.
  const hint = useTransform(camera, [0, 0.12 * DEPTH], [1, 0]);
  const [active, setActive] = useState(0);
  const tilt = usePointerTilt(2.5);

  useMotionValueEvent(camera, "change", (v) => {
    const next = Math.min(N - 1, Math.max(0, Math.round(v / DEPTH)));
    setActive((cur) => (cur === next ? cur : next));
  });

  return (
    <section id="journey" ref={ref} className="flight" aria-labelledby="flight-title">
      <div
        className="flight-stage"
        onPointerMove={tilt.onPointerMove}
        onPointerLeave={tilt.onPointerLeave}
      >
        <motion.div aria-hidden className="flight-floor" style={{ backgroundPositionY: floor }} />
        <motion.div aria-hidden className="flight-six" style={{ y: sixY, scale: sixScale }}>
          6
        </motion.div>

        <motion.div
          className="flight-scene"
          style={{ z: camera, rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        >
          {RINGS.map((at) => (
            <Ring key={at} at={at} camera={camera} />
          ))}
          {CHAPTERS.map((c, i) => (
            <Card key={c.year} chapter={c} index={i} camera={camera} />
          ))}
        </motion.div>

        <header className="flight-head">
          <span className="section-eyebrow">Experience</span>
          <h2 id="flight-title">
            Six years,
            <br />
            <em>one flight path.</em>
          </h2>
        </header>

        <motion.p aria-hidden className="flight-hint" style={{ opacity: hint }}>
          Scroll to fly through
        </motion.p>

        <ol className="flight-rail" aria-label="Career chapters">
          {CHAPTERS.map((c, i) => (
            <li key={c.year} className={cn(i === active && "is-active")}>
              <span>{c.year.split(" ")[0]}</span>
              <i aria-hidden />
            </li>
          ))}
        </ol>
      </div>

      {/* Reduced motion: the same chapters as a plain list. */}
      <div className="flight-static">
        <h2>
          Six years, <em>one flight path.</em>
        </h2>
        <div>
          {CHAPTERS.map((c, i) => (
            <article key={c.year} className="flight-card">
              <div className="flight-card-inner">
                <ChapterBody chapter={c} index={i} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
