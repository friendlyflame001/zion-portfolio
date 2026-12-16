import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Apple,
  BookOpen,
  Building2,
  Clapperboard,
  Github,
  Globe,
  ImageDown,
  MapPin,
  MessageCircle,
  Palette,
  Play,
  ShieldCheck,
  Smartphone,
  Store,
  Users,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { Counter, GlassCard, Pill, Reveal, SectionHeading } from "./primitives";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ Data */

const IMG = "/images/uniconnect";

type Screen = {
  id: string;
  label: string;
  title: string;
  copy: string;
  points: string[];
  src: string;
  alt: string;
  badge?: string;
};

/* To add a screen: drop a screenshot into public/images/uniconnect and add an entry here. */
const SCREENS: Screen[] = [
  {
    id: "feed",
    label: "Feed",
    title: "A feed with stories and Reels, filtered to your campus.",
    copy: "Switch between Feed and Reels, post a story, and choose who you see, from everyone to just your school. Every post has a Connect button, so meeting people takes one tap.",
    points: [
      "Feed and Reels tabs",
      "Stories and an audience filter",
      "Like, comment, repost, share and bookmark",
    ],
    src: `${IMG}/feed.webp`,
    alt: "UniConnect feed with Feed and Reels tabs, a story button, an audience filter and posts with Connect buttons",
  },
  {
    id: "discover",
    label: "Discover",
    title: "Find people, vendors, products and books.",
    copy: "One search covers students and departments. Filter by department and level, check trending hashtags, and browse shelves of students in your department and year with a request button on every card.",
    points: [
      "People, Vendors, Products and Books tabs",
      "Department and level filters",
      "Trending hashtags and connection requests",
    ],
    src: `${IMG}/discover.webp`,
    alt: "UniConnect Discover screen with search, People, Vendors, Products and Books tabs, trending hashtags and shelves of students",
  },
  {
    id: "marketplace",
    label: "Marketplace",
    title: "A student marketplace with verified vendors.",
    copy: "Browse food, fashion and more from fellow students, with a CAC verified filter, category chips and a My shop button for anyone who wants to sell. Prices are shown, or you can contact the seller.",
    points: [
      "CAC verified filter and category chips",
      "Product cards with price or contact for price",
      "Open your own shop from the same screen",
    ],
    src: `${IMG}/market.webp`,
    alt: "UniConnect marketplace with a CAC verified filter, category chips and product cards for food and fashion",
  },
  {
    id: "inbox",
    label: "Inbox",
    title: "Inbox, requests and communities in one place.",
    copy: "Direct messages sit next to message requests and community chats under one Chat tab, with search across every conversation and a button to start a new one from anywhere.",
    points: [
      "Inbox, Requests and Communities tabs",
      "Search chats and messages",
      "Start a new chat from anywhere",
    ],
    src: `${IMG}/inbox.webp`,
    alt: "UniConnect inbox with Inbox, Requests and Communities tabs, a search bar and a list of conversations",
  },
  {
    id: "study",
    label: "Study",
    title: "A private study workspace with streaks.",
    copy: "Course notebooks for PDFs and notes that stay private on your device. Only your activity dates sync, and logging three pages or saving a new note keeps your study streak alive.",
    points: [
      "Course notebooks for PDFs and notes",
      "Study streaks on Nigeria time",
      "Private by design: files stay on your device",
    ],
    src: `${IMG}/study.webp`,
    alt: "UniConnect Study workspace with a study streak card and a form to create course notebooks",
    badge: "New",
  },
  {
    id: "profile",
    label: "Profile",
    title: "An academic identity, front and centre.",
    copy: "Your school, department and level sit under your name with a bio, interests and a one-tap route into your Study workspace, alongside your posts, followers and connections.",
    points: [
      "Department and level on every profile",
      "Posts, followers and connections",
      "Quick link to the Study workspace",
    ],
    src: `${IMG}/profile.webp`,
    alt: "UniConnect profile with cover photo, department and level, bio, Study workspace button and post, follower and connection counts",
  },
  {
    id: "map",
    label: "Campus Map",
    title: "Find your way around campus.",
    copy: "A map of landmarks, study spots and campus services is on the way. The preview is an illustration only and does not ask for location access.",
    points: [
      "Libraries, unions and study spots",
      "Campus services at a glance",
      "No location access needed",
    ],
    src: `${IMG}/map.webp`,
    alt: "UniConnect Campus Map preview showing landmarks such as the main library, student union, science block and cafeteria",
    badge: "Coming soon",
  },
];

type Feature = { icon: LucideIcon; title: string; copy: string };

const FEATURES: Feature[] = [
  {
    icon: Users,
    title: "Coursemate discovery",
    copy: "Department, level and school filters put your class first. Connect, or stay private.",
  },
  {
    icon: Building2,
    title: "Department communities",
    copy: "Posts, polls, a Resources tab for slides and past questions, and exam groups that expire.",
  },
  {
    icon: MessageCircle,
    title: "Rich messaging",
    copy: "Voice notes, files, stickers from your photos, view-once pictures and search across every chat.",
  },
  {
    icon: Store,
    title: "Campus marketplace",
    copy: "Free shops for any student, products, books and services, plus an optional hand-checked CAC badge.",
  },
  {
    icon: WifiOff,
    title: "Offline first",
    copy: "Recent chats, feeds and pages open without signal. Messages you send go out when you reconnect.",
  },
  {
    icon: ImageDown,
    title: "Light on data",
    copy: "Photos are resized on the phone before upload, so a 5 MB picture usually goes up under 1 MB.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy and safety",
    copy: "Private profiles, hidden connection lists, block and report from anywhere, moderator-reviewed reports.",
  },
  {
    icon: Palette,
    title: "Themes and text sizes",
    copy: "Light, Dark, Midnight and Graphite themes with four text sizes for comfortable reading.",
  },
  {
    icon: BookOpen,
    title: "Study workspace",
    copy: "Course notebooks, private PDFs and notes that stay on your device, and a daily study streak.",
  },
  {
    icon: Clapperboard,
    title: "Feed, Reels and stories",
    copy: "Post, share short videos and add stories, with an audience filter from everyone to your own campus.",
  },
  {
    icon: MapPin,
    title: "Campus map, coming soon",
    copy: "Landmarks, study spots and campus services, designed with no location access required.",
  },
  {
    icon: Smartphone,
    title: "iOS, Android and web",
    copy: "One account everywhere. Start on your phone and carry on from a laptop browser.",
  },
];

const CAMPUSES = [
  { code: "EKSU", name: "Ekiti State University", place: "Ado-Ekiti" },
  { code: "FUOYE", name: "Federal University Oye-Ekiti", place: "Oye-Ekiti" },
  { code: "ABUAD", name: "Afe Babalola University", place: "Ado-Ekiti" },
  { code: "BOUESTI", name: "Bamidele Olumilua University", place: "Ikere-Ekiti" },
];

const METRICS = [
  { value: 2000, suffix: "+", label: "Student accounts" },
  { value: 4, suffix: "", label: "Ekiti campuses" },
  { value: 3, suffix: "", label: "Platforms: iOS, Android, web" },
  { value: 4, suffix: "", label: "Themes, 4 text sizes" },
];

const UNI_STACK = [
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Supabase",
  "Cloudinary",
  "Render",
];

const AUTOPLAY_MS = 6500;

/* ----------------------------------------------------------------- Phone */

function Phone({ screen, priority }: { screen: Screen; priority?: boolean }) {
  return (
    <div className="uc-phone-frame">
      <div className="uc-phone-screen">
        <img
          src={screen.src}
          alt={screen.alt}
          width={720}
          height={1471}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Tour */

function Tour() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { margin: "-15% 0px -15% 0px" });
  const reduce = useReducedMotion();
  const n = SCREENS.length;
  const playing = inView && !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [playing, active, n]);

  const half = Math.floor(n / 2);
  const offsetOf = (i: number) => ((i - active + n + half) % n) - half;

  return (
    <div
      className="uc-tour grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Stage */}
      <div className="order-1 lg:order-2">
        <div
          ref={stageRef}
          className="uc-stage"
          role="group"
          aria-roledescription="carousel"
          aria-label="UniConnect app screens"
          onPointerMove={(e) => {
            if (reduce || e.pointerType !== "mouse" || !rigRef.current) return;
            const r = e.currentTarget.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            rigRef.current.style.setProperty("--ty", `${px * 16}deg`);
            rigRef.current.style.setProperty("--tx", `${-py * 8}deg`);
          }}
          onPointerLeave={() => {
            rigRef.current?.style.setProperty("--ty", "0deg");
            rigRef.current?.style.setProperty("--tx", "0deg");
          }}
        >
          <span aria-hidden className="uc-stage-glow" />
          <div className="uc-rig" ref={rigRef}>
            {SCREENS.map((s, i) => {
              const off = offsetOf(i);
              const abs = Math.abs(off);
              const isActive = off === 0;
              return (
                <div
                  key={s.id}
                  className="uc-phone"
                  data-active={isActive}
                  aria-hidden={abs > 1 ? true : undefined}
                  style={
                    {
                      "--off": Math.max(-1, Math.min(1, off)) * (abs > 1 ? 1 : 1),
                      "--s": isActive ? 1 : abs === 1 ? 0.8 : 0.6,
                      "--z": isActive ? "0px" : abs === 1 ? "-150px" : "-280px",
                      "--o": isActive ? 1 : abs === 1 ? 0.55 : 0,
                      zIndex: isActive ? 30 : abs === 1 ? 20 : 10,
                      pointerEvents: abs > 1 ? "none" : "auto",
                    } as React.CSSProperties
                  }
                >
                  {isActive ? (
                    <Phone screen={s} priority={i === 0} />
                  ) : (
                    <button
                      type="button"
                      className="uc-phone-button"
                      tabIndex={abs > 1 ? -1 : 0}
                      onClick={() => setActive(i)}
                      aria-label={`Show the ${s.label} screen`}
                    >
                      <Phone screen={s} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-2 flex items-center justify-center gap-2" aria-hidden>
          {SCREENS.map((s, i) => (
            <span key={s.id} className={cn("uc-dot", i === active && "uc-dot-active")} />
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="order-2 lg:order-1">
        <ol className="uc-tabs" aria-label="App features">
          {SCREENS.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.id} className={cn("uc-tab", isActive && "uc-tab-active")}>
                <button
                  type="button"
                  id={`uc-tab-${s.id}`}
                  aria-expanded={isActive}
                  aria-controls={`uc-panel-${s.id}`}
                  onClick={() => setActive(i)}
                  className="uc-tab-head"
                >
                  <span className="uc-tab-index">{String(i + 1).padStart(2, "0")}</span>
                  <span className="uc-tab-label">
                    {s.label}
                    {s.badge ? <span className="uc-badge">{s.badge}</span> : null}
                  </span>
                  <span aria-hidden className="uc-tab-title">
                    {isActive ? "" : s.title.replace(/\.$/, "")}
                  </span>
                </button>
                <div
                  id={`uc-panel-${s.id}`}
                  role="region"
                  aria-labelledby={`uc-tab-${s.id}`}
                  className="uc-tab-body"
                >
                  <div>
                    <div className="uc-tab-inner">
                      <h3>{s.title}</h3>
                      <p>{s.copy}</p>
                      <ul>
                        {s.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                {isActive ? (
                  <span
                    aria-hidden
                    key={`${s.id}-${paused}-${playing}`}
                    className="uc-progress"
                    style={{
                      animationDuration: `${AUTOPLAY_MS}ms`,
                      animationPlayState: playing ? "running" : "paused",
                    }}
                  />
                ) : null}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------- Section */

const LINK_BASE =
  "inline-flex items-center justify-between gap-3 rounded-xl border border-border px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent";

export function Featured() {
  return (
    <section id="uniconnect" className="section-pad relative px-6">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Featured Project"
            title="UniConnect: one app for the whole campus."
            description="A student platform for Ekiti campuses. Find coursemates, share Reels and stories, study with streaks, chat on any network and buy from students who sell. I founded it, designed it and built it end to end."
          />
          <Reveal delay={0.1}>
            <ul className="uc-platforms" aria-label="Available on">
              <li>
                <Apple className="size-4" /> iOS
              </li>
              <li>
                <Play className="size-4" /> Android
              </li>
              <li>
                <Globe className="size-4" /> Web
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Interactive tour */}
        <div className="mt-16">
          <Tour />
        </div>

        {/* Metrics */}
        <Reveal delay={0.05}>
          <dl className="uc-metrics proof-list mt-20">
            {METRICS.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>
                  <Counter to={m.value} suffix={m.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Feature grid */}
        <div className="mt-24">
          <p className="font-display text-sm tracking-widest text-muted-foreground uppercase">
            What's inside
          </p>
          <h3 className="mt-3 max-w-2xl font-display-serif text-3xl leading-tight text-balance sm:text-4xl">
            Built for the phone in your pocket and the network you actually have.
          </h3>
          <div className="uc-features mt-10">
            {FEATURES.map((f) => (
              <GlassCard key={f.title} className="uc-feature" hover={false}>
                <span className="uc-feature-icon">
                  <f.icon className="size-5" />
                </span>
                <h4>{f.title}</h4>
                <p>{f.copy}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Campuses */}
        <div className="mt-24">
          <p className="font-display text-sm tracking-widest text-muted-foreground uppercase">
            On campus at
          </p>
          <ul className="uc-campuses mt-6">
            {CAMPUSES.map((c) => (
              <li key={c.code}>
                <span className="uc-campus-code">{c.code}</span>
                <span className="uc-campus-name">{c.name}</span>
                <span className="uc-campus-place">{c.place}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Stack + links */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <p className="font-display text-sm tracking-widest text-muted-foreground uppercase">
              My role
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Founder, product designer and lead engineer. I own the roadmap, the interface and the
              codebase, from first wireframe and brand to store releases, moderation tooling and the
              support inbox.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {UNI_STACK.map((t) => (
                <Pill key={t}>{t}</Pill>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <GlassCard className="p-6" hover={false}>
              <p className="font-display text-sm tracking-widest text-muted-foreground uppercase">
                Explore
              </p>
              <div className="mt-5 grid gap-3">
                <a
                  href="https://uniconnectng.com.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl aurora px-5 py-3 text-sm font-medium text-primary-foreground"
                >
                  Visit uniconnectng.com.ng <ArrowUpRight className="size-4" />
                </a>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <a
                    href="https://apps.apple.com/ng/app/uniconect/id6807376496"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BASE}
                  >
                    App Store <Apple className="size-4" />
                  </a>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.uniconnect.social"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_BASE}
                  >
                    Google Play <Play className="size-4" />
                  </a>
                </div>
                <a
                  href="https://uniconnectng.com.ng/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_BASE}
                >
                  Open the web app <Globe className="size-4" />
                </a>
                <a
                  href="https://github.com/friendlyflame001/zion-portfolio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_BASE}
                >
                  GitHub <Github className="size-4" />
                </a>
                <a href="#writing" className={LINK_BASE}>
                  Case Study <ArrowUpRight className="size-4" />
                </a>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
