import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

/* -------------------------------------------------------------------------- */
/*  Constants and content                                                     */
/* -------------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1];
const FONT_STACK =
  '"Outfit", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

const RESUME_HREF = "/documents/Godwin-Ashiekaa.pdf";
const FORMSPREE_URL = "https://formspree.io/f/mdkaloln";
const EMAIL = "ashiekaagodwin1@gmail.com";
const GITHUB = "https://github.com/Godwinash";
const LINKEDIN = "https://www.linkedin.com/in/godwin-ashiekaa-2a7aa9411";

const NAV = [
  { id: "home", label: "Home", short: "Home" },
  { id: "about", label: "About", short: "About" },
  { id: "experience", label: "Experience", short: "Career" },
  { id: "projects", label: "Projects", short: "Work" },
  { id: "skills", label: "Skills", short: "Stack" },
  { id: "contact", label: "Contact", short: "Contact" },
];

const EXPERIENCE = [
  {
    role: "Lead Product Developer",
    org: "African Data Strategist",
    place: "Lagos, Nigeria (remote)",
    period: "May 2026 to Nov 2026",
    points: [
      "Selected to lead product development for an early-stage fintech and data company.",
      "Designed and built the Forensic Probe Dashboard, an executive monitoring interface for spotting financial and data anomalies.",
      "Worked on product architecture and frontend implementation for a data-security and operations product.",
    ],
  },
  {
    role: "SIWES Trainee",
    org: "Megamore Wireless Broadband",
    place: "Kano, Nigeria",
    period: "Mar 2026 to May 2026",
    points: [
      "Industrial training in a broadband environment, with exposure to network systems and enterprise workflows.",
      "Studied backend and infrastructure technologies while continuing independent engineering work.",
    ],
  },
];

const EDUCATION = {
  degree: "B.Sc Information Technology",
  school: "Bayero University Kano",
  period: "2024 to 2027, in progress",
  coursework: [
    "Software Engineering",
    "Systems Analysis and Design",
    "Object-Oriented Programming",
    "Data Structures and Algorithms",
    "Net-Centric Computing",
  ],
};

const FEATURED = [
  {
    id: "forensic-probe",
    visual: "probe",
    title: "Forensic Probe Dashboard",
    badge: { label: "Client project", tone: "slate" },
    note: "Built at African Data Strategist",
    summary:
      "An executive dashboard for monitoring high-velocity operational and financial data, built to surface anomalies and potential data or revenue leakage.",
    highlights: [
      "A real-time “Strike-Zone” indicator flags critical logic anomalies for immediate investigation.",
      "Interactive visualizations and monitoring views designed for fast executive decisions.",
      "High-contrast dark interface, structured to connect to more data sources and forensic workflows.",
    ],
    tags: ["Dashboard", "Data visualization", "Real-time monitoring", "Dark UI"],
    links: [],
  },
  {
    id: "cedar-ppsis",
    visual: "school",
    title: "Cedar Presidential Private School Management System",
    badge: { label: "In progress", tone: "blue" },
    note: "Architecture and database design complete",
    summary:
      "A school information system for a private school in Kano, covering admissions, academics, attendance, results, report cards, and online fee payment, with role-based access for the proprietor, principal, parents, and accountants. Designed to support 1,000+ students.",
    highlights: [
      "End-to-end PostgreSQL schema and migration strategy, from academic structure through results and finance.",
      "Results workflow where report cards only generate once every assessment for the term is approved.",
      "Fee module designed for multi-child checkout through Paystack or Flutterwave.",
    ],
    tags: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma"],
    links: [],
  },
  {
    id: "agencyflow",
    visual: "image",
    image: "/images/agencyflow.png",
    imageAlt: "AgencyFlow CRM dashboard preview",
    title: "AgencyFlow CRM",
    badge: { label: "In progress", tone: "blue" },
    note: "Private build, not yet published",
    summary:
      "A client and workflow management system for agencies to organize tasks, track business income, and monitor client engagement.",
    highlights: [
      "Dashboards for tracking client interactions, leads, and project tasks.",
      "JWT authentication, API communication, and structured data management.",
      "Architecture planned to grow into analytics and automation features.",
    ],
    tags: ["React", "TailwindCSS", "Node.js", "JWT", "MongoDB", "Vite"],
    links: [],
  },
];

const MORE = [
  {
    title: "Checkit Product Explorer",
    image: "/images/checkit.png",
    badge: { label: "Frontend assessment", tone: "slate" },
    summary:
      "A product exploration interface built as a frontend assessment for a mid-level frontend role, focused on clean data presentation, responsive layout, and polish.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Vercel"],
    live: "https://frontend-assessment-godwin.vercel.app",
    repo: "https://github.com/Godwinash/frontend-assessment-godwin",
  },
  {
    title: "Lamisking Pixiesalon and Spa",
    image: "/images/lamisking.png",
    badge: { label: "Live", tone: "green" },
    summary:
      "Website for a pixie-cut specialist salon and spa in Wuse, Abuja, presenting its story and services in a clean, responsive layout.",
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Vercel"],
    live: "https://lamisking-pixiesalon.vercel.app/",
    repo: "https://github.com/Godwinash/lamisking-pixiesalon",
  },
  {
    title: "Cilantro Kano Restaurant",
    image: "/images/cilantro-kano.png",
    badge: { label: "Live", tone: "green" },
    summary:
      "A visually driven website for a Kano restaurant that presents the brand and atmosphere in a responsive layout.",
    tags: ["React", "TailwindCSS", "Vite", "ESLint", "Vercel"],
    live: "https://cilantro-kano.vercel.app/",
    repo: "https://github.com/Godwinash/cilantro-kano",
  },
  {
    title: "Travel Agency Demo",
    image: "/images/travel-agency.png",
    badge: { label: "Live", tone: "green" },
    summary:
      "Landing page for a travel agency with curated city highlights, a clean hero, and a fully responsive layout.",
    tags: ["HTML", "CSS", "JavaScript"],
    live: "https://godwinash.github.io/travel_agency_demo",
    repo: "https://github.com/Godwinash/travel_agency_demo",
  },
  {
    title: "Yum Brand Redesign",
    image: "/images/yum-redesign.png",
    badge: { label: "Redesign concept", tone: "slate" },
    summary:
      "A UI redesign concept for a fast-food brand with modern layouts, improved readability, and a cleaner interface.",
    tags: ["HTML", "TailwindCSS", "JavaScript"],
    live: "https://godwinash.github.io/yum-demo",
    repo: "https://github.com/Godwinash/yum-demo",
  },
];

const SKILLS = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "TailwindCSS",
      "Vite",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend and APIs",
    items: ["Node.js", "Express.js", "REST APIs", "GraphQL", "JWT authentication"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Mongoose", "Redis"],
  },
  {
    title: "Testing and automation",
    items: ["Vitest", "Playwright", "Puppeteer", "ESLint"],
  },
  {
    title: "Tools",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Chrome DevTools",
      "Postman",
      "BrowserStack",
      "Jira",
    ],
  },
  {
    title: "Architecture",
    items: [
      "Component-based design",
      "Database design",
      "Authentication and authorization",
      "API integration",
      "Real-time web apps",
      "Responsive design",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Helpers, theme tokens, global CSS                                         */
/* -------------------------------------------------------------------------- */

const cn = (...classes) => classes.filter(Boolean).join(" ");

const getThemeByHour = (hour) => (hour >= 7 && hour < 19 ? "light" : "dark");

function makeTokens(theme) {
  const light = theme === "light";
  return {
    theme,
    light,
    muted: light ? "text-slate-700" : "text-slate-300",
    faint: light ? "text-slate-600" : "text-slate-400",
    accent: light ? "text-blue-700" : "text-sky-300",
  };
}

const ThemeCtx = createContext(makeTokens("light"));
const useT = () => useContext(ThemeCtx);

/*
  Glass model (inspired by Apple's liquid glass):
  - heavy backdrop blur with boosted saturation so colour behind bleeds through
  - a 1px specular rim lit from the top left (gradient mask border)
  - a soft sheen on the top edge plus a pointer-following highlight
  - spring-driven selection "lens" in the navigation
*/
const GLOBAL_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap");

html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { margin: 0; }

.ga-root {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --accent: #0a84ff;
}

.ga-root[data-theme="light"] {
  --text: #0b1220;
  --glass-bg: rgba(255, 255, 255, 0.34);
  --glass-edge: rgba(255, 255, 255, 0.55);
  --rim-a: rgba(255, 255, 255, 0.98);
  --rim-b: rgba(255, 255, 255, 0.6);
  --sheen-top: rgba(255, 255, 255, 0.5);
  --spot: rgba(255, 255, 255, 0.65);
  --glass-shadow:
    0 1px 1px rgba(255, 255, 255, 0.7) inset,
    0 -1px 1px rgba(120, 150, 220, 0.12) inset,
    0 24px 60px -24px rgba(40, 80, 180, 0.34),
    0 6px 18px -6px rgba(40, 80, 180, 0.12);
  --glass-shadow-hover:
    0 1px 1px rgba(255, 255, 255, 0.8) inset,
    0 -1px 1px rgba(120, 150, 220, 0.14) inset,
    0 34px 70px -24px rgba(40, 80, 180, 0.42),
    0 10px 24px -8px rgba(40, 80, 180, 0.16);
  --nav-text: #334155;
  --nav-active: #0a6cff;
  --ind-bg: linear-gradient(180deg, rgba(255,255,255,0.95), rgba(255,255,255,0.6));
  --ind-border: rgba(255, 255, 255, 0.95);
  --ind-shadow: 0 1px 0 rgba(255,255,255,1) inset, 0 6px 16px -4px rgba(40, 80, 180, 0.28);
  --chip-bg: rgba(255, 255, 255, 0.5);
  --chip-border: rgba(255, 255, 255, 0.8);
  --chip-text: #334155;
  --field-bg: rgba(255, 255, 255, 0.5);
  --field-border: rgba(255, 255, 255, 0.85);
  --field-placeholder: #64748b;
  --line: rgba(100, 116, 139, 0.28);
  --bg-a: #e6f0ff;
  --bg-b: #f1e9ff;
  --bg-c: #e3f6ff;
}

.ga-root[data-theme="dark"] {
  --text: #f1f5f9;
  --glass-bg: rgba(255, 255, 255, 0.07);
  --glass-edge: rgba(255, 255, 255, 0.08);
  --rim-a: rgba(255, 255, 255, 0.4);
  --rim-b: rgba(255, 255, 255, 0.12);
  --sheen-top: rgba(255, 255, 255, 0.08);
  --spot: rgba(130, 170, 255, 0.2);
  --glass-shadow:
    0 1px 1px rgba(255, 255, 255, 0.18) inset,
    0 -1px 1px rgba(0, 0, 0, 0.3) inset,
    0 28px 60px -24px rgba(0, 0, 0, 0.65),
    0 6px 18px -6px rgba(0, 0, 0, 0.4);
  --glass-shadow-hover:
    0 1px 1px rgba(255, 255, 255, 0.24) inset,
    0 -1px 1px rgba(0, 0, 0, 0.3) inset,
    0 38px 72px -24px rgba(0, 0, 0, 0.75),
    0 10px 26px -8px rgba(0, 0, 0, 0.45);
  --nav-text: #cbd5e1;
  --nav-active: #ffffff;
  --ind-bg: linear-gradient(180deg, rgba(255,255,255,0.26), rgba(255,255,255,0.12));
  --ind-border: rgba(255, 255, 255, 0.28);
  --ind-shadow: 0 1px 0 rgba(255,255,255,0.3) inset, 0 6px 16px -4px rgba(0, 0, 0, 0.5);
  --chip-bg: rgba(255, 255, 255, 0.07);
  --chip-border: rgba(255, 255, 255, 0.14);
  --chip-text: #e2e8f0;
  --field-bg: rgba(255, 255, 255, 0.06);
  --field-border: rgba(255, 255, 255, 0.14);
  --field-placeholder: #94a3b8;
  --line: rgba(255, 255, 255, 0.14);
  --bg-a: #060814;
  --bg-b: #0b1026;
  --bg-c: #0a0f1f;
}

.ga-root { color: var(--text); }

/* ---- Glass surface ---- */
.glass {
  position: relative;
  overflow: hidden;
  background: var(--glass-bg);
  border: 1px solid var(--glass-edge);
  -webkit-backdrop-filter: blur(var(--blur, 26px)) saturate(185%);
  backdrop-filter: blur(var(--blur, 26px)) saturate(185%);
  box-shadow: var(--glass-shadow);
  transition: transform 0.55s var(--ease), box-shadow 0.55s var(--ease), background 0.4s;
}
.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px;
  background: linear-gradient(145deg, var(--rim-a) 0%, transparent 34%, transparent 62%, var(--rim-b) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
  z-index: 0;
}
.glass::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 0;
  background:
    radial-gradient(420px circle at var(--mx, 15%) var(--my, 0%), var(--spot), transparent 62%),
    linear-gradient(180deg, var(--sheen-top), transparent 36%);
}
.glass-strong { --blur: 38px; background: color-mix(in srgb, var(--glass-bg) 100%, transparent); }
.ga-root[data-theme="light"] .glass-strong { background: rgba(255, 255, 255, 0.46); }
.ga-root[data-theme="dark"] .glass-strong { background: rgba(255, 255, 255, 0.09); }

@media (hover: hover) {
  .glass-lift:hover { transform: translateY(-4px); box-shadow: var(--glass-shadow-hover); }
}

/* ---- Navigation ---- */
.ga-navlink {
  position: relative;
  color: var(--nav-text);
  transition: color 0.35s var(--ease);
  -webkit-tap-highlight-color: transparent;
}
.ga-navlink:hover { color: var(--text); }
.ga-navlink[aria-current="true"] { color: var(--nav-active); }
.ga-indicator {
  background: var(--ind-bg);
  border: 1px solid var(--ind-border);
  box-shadow: var(--ind-shadow);
  -webkit-backdrop-filter: blur(10px) saturate(160%);
  backdrop-filter: blur(10px) saturate(160%);
}
.ga-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 2.5rem;
  width: 2.5rem;
  border-radius: 9999px;
  color: var(--nav-text);
  cursor: pointer;
  transition: color 0.3s, transform 0.3s var(--ease);
}
.ga-icon-btn:hover { color: var(--text); }
.ga-icon-btn:active { transform: scale(0.92); }

/* ---- Buttons, chips, fields ---- */
.ga-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border-radius: 9999px;
  padding: 0.8rem 1.4rem;
  font-size: 0.9rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  border: 0;
  transition: filter 0.3s, box-shadow 0.4s var(--ease), background 0.3s;
  -webkit-tap-highlight-color: transparent;
}
.ga-btn-sm { padding: 0.5rem 1rem; font-size: 0.85rem; }
.ga-btn-primary {
  color: #fff;
  background: linear-gradient(180deg, #52a9ff 0%, #0a84ff 55%, #0a6bf0 100%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.6) inset, 0 -1px 0 rgba(0, 40, 120, 0.25) inset, 0 12px 28px -10px rgba(10, 132, 255, 0.7);
}
.ga-btn-primary:hover { filter: brightness(1.07); box-shadow: 0 1px 0 rgba(255,255,255,0.6) inset, 0 -1px 0 rgba(0,40,120,0.25) inset, 0 16px 34px -10px rgba(10,132,255,0.8); }
.ga-btn-ghost {
  color: var(--text);
  background: var(--chip-bg);
  border: 1px solid var(--chip-border);
  -webkit-backdrop-filter: blur(18px) saturate(180%);
  backdrop-filter: blur(18px) saturate(180%);
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.35) inset;
}
.ga-btn-ghost:hover { filter: brightness(1.08); }
.ga-btn[disabled] { opacity: 0.65; cursor: progress; }

.ga-chip {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--chip-border);
  background: var(--chip-bg);
  color: var(--chip-text);
  border-radius: 9999px;
  padding: 0.3rem 0.85rem;
  font-size: 0.8125rem;
  line-height: 1.25rem;
}

.ga-field {
  width: 100%;
  border-radius: 1.1rem;
  border: 1px solid var(--field-border);
  background: var(--field-bg);
  color: var(--text);
  padding: 0.85rem 1rem;
  font: inherit;
  font-size: 0.95rem;
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.25) inset;
  transition: border-color 0.3s, box-shadow 0.3s, background 0.3s;
}
.ga-field::placeholder { color: var(--field-placeholder); }
.ga-field:focus { outline: none; border-color: #0a84ff; box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.22); }

a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid #60a5fa;
  outline-offset: 3px;
}

/* ---- Ambient background ---- */
.ga-bg { background: linear-gradient(160deg, var(--bg-a) 0%, var(--bg-b) 55%, var(--bg-c) 100%); }
.ga-orb { position: absolute; border-radius: 9999px; filter: blur(70px); will-change: transform; }

@keyframes ga-rise {
  0%   { transform: translate3d(0, 0, 0) scale(0.96); opacity: 0; }
  12%  { opacity: 1; }
  50%  { transform: translate3d(14px, -60vh, 0) scale(1.03); }
  88%  { opacity: 1; }
  100% { transform: translate3d(-10px, -130vh, 0) scale(0.98); opacity: 0; }
}
@keyframes ga-float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50%      { transform: translate3d(0, -12px, 0); }
}
@keyframes ga-drift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50%      { transform: translate3d(40px, -30px, 0) scale(1.08); }
}
@keyframes ga-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%      { opacity: 0.45; transform: scale(1.5); }
}
.ga-bubble {
  animation-name: ga-rise;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}
.ga-float { animation: ga-float 9s ease-in-out infinite; }
.ga-float-slow { animation: ga-float 12s ease-in-out infinite; animation-delay: -4s; }
.ga-drift { animation: ga-drift 22s ease-in-out infinite; }
.ga-pulse { animation: ga-pulse 2s ease-in-out infinite; }

/* ---- Accessibility fallbacks ---- */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .ga-root[data-theme="light"] .glass { background: rgba(255, 255, 255, 0.82); }
  .ga-root[data-theme="dark"] .glass { background: rgba(24, 28, 48, 0.9); }
}
@media (prefers-reduced-transparency: reduce) {
  .ga-root[data-theme="light"] .glass { background: rgba(255, 255, 255, 0.88); }
  .ga-root[data-theme="dark"] .glass { background: rgba(22, 26, 44, 0.94); }
  .glass { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .ga-bubble { display: none; }
  .ga-float, .ga-float-slow, .ga-pulse, .ga-drift { animation: none; }
  .glass, .glass-lift:hover { transition: none; transform: none; }
}
`;

/* -------------------------------------------------------------------------- */
/*  Hooks                                                                     */
/* -------------------------------------------------------------------------- */

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    try {
      const saved = window.localStorage.getItem("ga-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      /* storage unavailable */
    }
    return getThemeByHour(new Date().getHours());
  });
  const manual = useRef(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ga-theme");
      manual.current = saved === "light" || saved === "dark";
    } catch {
      manual.current = false;
    }
    const id = setInterval(() => {
      if (!manual.current) setTheme(getThemeByHour(new Date().getHours()));
    }, 60000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    manual.current = true;
    const next = theme === "light" ? "dark" : "light";
    try {
      window.localStorage.setItem("ga-theme", next);
    } catch {
      /* ignore */
    }
    setTheme(next);
  }, [theme]);

  return [theme, toggle];
}

/*
  Scroll spy.
  Instead of IntersectionObserver thresholds (which break on very tall sections
  like Projects), we pick the last section whose top has crossed a reading line
  near the upper part of the viewport. Edge cases: top of page is always Home,
  bottom of page is always the last section. Clicking a tab locks the highlight
  to that tab until the smooth scroll settles, so it never flickers through the
  sections it passes.
*/
function useScrollSpy(ids) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(ids[0]);
  const lockRef = useRef(null);
  const timerRef = useRef(0);

  const compute = useCallback(() => {
    const doc = document.documentElement;
    const line = Math.max(160, window.innerHeight * 0.35);
    let current = ids[0];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= line) current = id;
    }
    if (window.scrollY < 8) current = ids[0];
    else if (window.innerHeight + window.scrollY >= doc.scrollHeight - 6)
      current = ids[ids.length - 1];
    setActive(current);
  }, [ids]);

  useEffect(() => {
    let raf = 0;

    const settle = () => {
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        lockRef.current = null;
        compute();
      }, 180);
    };

    const onScroll = () => {
      if (lockRef.current) {
        settle();
        return;
      }
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          compute();
        });
      }
    };

    const unlock = () => {
      if (lockRef.current) {
        lockRef.current = null;
        clearTimeout(timerRef.current);
      }
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
      cancelAnimationFrame(raf);
      clearTimeout(timerRef.current);
    };
  }, [compute]);

  const goTo = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      lockRef.current = id;
      setActive(id);
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      try {
        window.history.replaceState(null, "", `#${id}`);
      } catch {
        /* ignore */
      }
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        lockRef.current = null;
        compute();
      }, 220);
    },
    [compute, reduce]
  );

  return { active, goTo };
}

/* -------------------------------------------------------------------------- */
/*  Icons                                                                     */
/* -------------------------------------------------------------------------- */

function Svg({ children, size = 16, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

const ArrowUpRight = () => (
  <Svg size={14}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Svg>
);

const DownloadIcon = () => (
  <Svg>
    <path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" />
  </Svg>
);

const SunIcon = () => (
  <Svg size={18}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
);

const MoonIcon = () => (
  <Svg size={18}>
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
  </Svg>
);

const NAV_ICONS = {
  home: (
    <Svg size={20}>
      <path d="M3 11.5 12 4l9 7.5M5 10v10h14V10M10 20v-6h4v6" />
    </Svg>
  ),
  about: (
    <Svg size={20}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </Svg>
  ),
  experience: (
    <Svg size={20}>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
    </Svg>
  ),
  projects: (
    <Svg size={20}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </Svg>
  ),
  skills: (
    <Svg size={20}>
      <path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />
    </Svg>
  ),
  contact: (
    <Svg size={20}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Svg>
  ),
};

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

function GlassCard({
  className = "",
  radius = "rounded-[2rem]",
  interactive = false,
  strong = false,
  children,
}) {
  const ref = useRef(null);

  const onMove = useCallback((e) => {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "glass",
        strong && "glass-strong",
        interactive && "glass-lift",
        radius,
        className
      )}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

function Reveal({ children, delay = 0, y = 26, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function HeroReveal({ children, index = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay: 0.1 + index * 0.12 }}
    >
      {children}
    </motion.div>
  );
}

function Badge({ tone = "slate", children }) {
  const { light } = useT();
  const tones = {
    blue: light ? "bg-blue-100/90 text-blue-800" : "bg-blue-500/20 text-blue-100",
    green: light
      ? "bg-emerald-100/90 text-emerald-800"
      : "bg-emerald-500/20 text-emerald-100",
    slate: light ? "bg-slate-200/80 text-slate-700" : "bg-white/10 text-slate-200",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium",
        tones[tone]
      )}
    >
      {children}
    </span>
  );
}

function TagList({ tags }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="ga-chip">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Btn({ variant = "primary", small = false, className = "", children, ...rest }) {
  const classes = cn(
    "ga-btn",
    variant === "primary" ? "ga-btn-primary" : "ga-btn-ghost",
    small && "ga-btn-sm",
    className
  );
  const motionProps = { whileTap: { scale: 0.96 }, transition: { type: "spring", stiffness: 500, damping: 30 } };
  if (rest.href) {
    return (
      <motion.a className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }
  return (
    <motion.button className={classes} {...motionProps} {...rest}>
      {children}
    </motion.button>
  );
}

function ExternalLink({ href, label, variant = "primary", children }) {
  return (
    <Btn
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      variant={variant}
      small
    >
      {children}
      <ArrowUpRight />
    </Btn>
  );
}

function SectionHead({ title, blurb }) {
  const { muted } = useT();
  return (
    <div className="space-y-3">
      <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
        {title}
      </h2>
      {blurb && <p className={cn("max-w-2xl leading-8", muted)}>{blurb}</p>}
    </div>
  );
}

function Section({ id, title, blurb, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <Reveal>
          <SectionHead title={title} blurb={blurb} />
        </Reveal>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Background and progress                                                   */
/* -------------------------------------------------------------------------- */

function Background() {
  const { light } = useT();

  const bubbles = useMemo(
    () => [
      { size: 220, left: "6%", dur: 34, delay: 0 },
      { size: 130, left: "22%", dur: 26, delay: 9 },
      { size: 180, left: "40%", dur: 38, delay: 18 },
      { size: 90, left: "55%", dur: 22, delay: 4 },
      { size: 200, left: "70%", dur: 36, delay: 24 },
      { size: 120, left: "84%", dur: 28, delay: 12 },
      { size: 70, left: "94%", dur: 20, delay: 7 },
    ],
    []
  );

  const orbs = light
    ? [
        { c: "rgba(59,130,246,0.38)", s: 520, top: "-8%", left: "-8%", d: "0s" },
        { c: "rgba(168,85,247,0.28)", s: 460, top: "30%", left: "68%", d: "-7s" },
        { c: "rgba(34,211,238,0.30)", s: 480, top: "68%", left: "8%", d: "-13s" },
        { c: "rgba(244,114,182,0.22)", s: 380, top: "82%", left: "72%", d: "-4s" },
      ]
    : [
        { c: "rgba(37,99,235,0.34)", s: 540, top: "-10%", left: "-10%", d: "0s" },
        { c: "rgba(124,58,237,0.28)", s: 480, top: "30%", left: "68%", d: "-7s" },
        { c: "rgba(6,182,212,0.18)", s: 500, top: "68%", left: "6%", d: "-13s" },
        { c: "rgba(219,39,119,0.14)", s: 380, top: "82%", left: "72%", d: "-4s" },
      ];

  return (
    <div
      aria-hidden="true"
      className="ga-bg pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {orbs.map((o, i) => (
        <span
          key={i}
          className="ga-orb ga-drift"
          style={{
            width: o.s,
            height: o.s,
            top: o.top,
            left: o.left,
            background: o.c,
            animationDelay: o.d,
          }}
        />
      ))}
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="ga-bubble absolute rounded-full"
          style={{
            width: b.size,
            height: b.size,
            left: b.left,
            bottom: -b.size,
            animationDuration: `${b.dur}s`,
            animationDelay: `-${b.delay}s`,
            background: light
              ? "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(219,234,254,0.5) 24%, rgba(96,165,250,0.22) 48%, rgba(168,85,247,0.12) 72%, rgba(255,255,255,0.04) 100%)"
              : "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.36), rgba(96,165,250,0.16) 30%, rgba(59,130,246,0.14) 58%, rgba(168,85,247,0.07) 78%, rgba(255,255,255,0.02) 100%)",
            border: light
              ? "1px solid rgba(255,255,255,0.6)"
              : "1px solid rgba(255,255,255,0.12)",
            opacity: 0,
          }}
        />
      ))}
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-sky-400 via-blue-500 to-fuchsia-500"
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

function ThemeToggle({ onToggle, className = "" }) {
  const { light } = useT();
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className={cn("ga-icon-btn", className)}
    >
      <motion.span
        key={light ? "moon" : "sun"}
        initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE }}
        className="inline-flex"
      >
        {light ? <MoonIcon /> : <SunIcon />}
      </motion.span>
    </button>
  );
}

const LENS_SPRING = { type: "spring", stiffness: 420, damping: 36, mass: 0.9 };

function Navbar({ activeSection, onNavigate, onToggleTheme }) {
  return (
    <>
      {/* Desktop: floating glass capsule at the top */}
      <header className="fixed inset-x-0 top-5 z-50 hidden justify-center px-4 md:flex">
        <GlassCard
          radius="rounded-full"
          strong
          className="w-full max-w-4xl px-3 py-2"
        >
          <div className="flex items-center justify-between gap-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              aria-label="Godwin Ashiekaa, back to top"
              className="pl-3 text-sm font-semibold tracking-[0.2em]"
            >
              G.A
            </a>

            <nav aria-label="Primary" className="flex items-center gap-0.5">
              {NAV.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="ga-navlink rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-lens-desktop"
                        transition={LENS_SPRING}
                        className="ga-indicator absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5">
              <ThemeToggle onToggle={onToggleTheme} className="!h-9 !w-9" />
              <Btn href={RESUME_HREF} download small>
                Résumé
              </Btn>
            </div>
          </div>
        </GlassCard>
      </header>

      {/* Mobile: compact top bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          aria-label="Godwin Ashiekaa, back to top"
          className="glass glass-strong flex h-10 items-center rounded-full px-4 text-sm font-semibold tracking-[0.2em]"
        >
          <span className="relative z-10">G.A</span>
        </a>
        <div className="glass glass-strong flex items-center gap-1 rounded-full p-1">
          <span className="relative z-10 flex items-center gap-1">
            <ThemeToggle onToggle={onToggleTheme} />
            <a
              href={RESUME_HREF}
              download
              aria-label="Download résumé"
              className="ga-icon-btn"
            >
              <DownloadIcon />
            </a>
          </span>
        </div>
      </header>

      {/* Mobile: floating glass tab bar, like the iOS tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <div className="glass glass-strong w-full max-w-md rounded-[2rem] p-1.5">
          <ul className="relative z-10 grid grid-cols-6 gap-0.5">
            {NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="ga-navlink flex flex-col items-center gap-0.5 rounded-[1.5rem] px-1 py-2 text-[10.5px] font-medium"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-lens-mobile"
                        transition={LENS_SPRING}
                        className="ga-indicator absolute inset-0 rounded-[1.5rem]"
                      />
                    )}
                    <span className="relative z-10">{NAV_ICONS[item.id]}</span>
                    <span className="relative z-10">{item.short}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Project visuals                                                           */
/* -------------------------------------------------------------------------- */

function ProbeVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-4 text-[10px] text-slate-300 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-medium tracking-wide text-slate-200">Forensic Probe</span>
        <span className="flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-1 text-rose-300">
          <i className="ga-pulse inline-block h-1.5 w-1.5 rounded-full bg-rose-400" />
          Strike-Zone
        </span>
      </div>
      <svg viewBox="0 0 320 120" className="mt-3 w-full">
        <defs>
          <linearGradient id="ga-probe-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#60a5fa" stopOpacity="0.45" />
            <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 90 C30 80 50 95 80 70 S130 60 160 66 S210 30 240 44 S295 52 320 20 V120 H0Z"
          fill="url(#ga-probe-fill)"
        />
        <path
          d="M0 90 C30 80 50 95 80 70 S130 60 160 66 S210 30 240 44 S295 52 320 20"
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
        />
        <circle cx="240" cy="44" r="4.5" fill="#fb7185" />
        <circle cx="240" cy="44" r="10" fill="none" stroke="#fb7185" strokeOpacity="0.5" />
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[72, 48, 88].map((w, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
            <div className="h-1.5 w-8 rounded-full bg-white/20" />
            <div className="mt-2.5 h-1.5 rounded-full bg-white/10">
              <div
                className={cn("h-full rounded-full", i === 2 ? "bg-rose-400" : "bg-sky-400")}
                style={{ width: `${w}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SchoolVisual() {
  const tiles = ["Admissions", "Attendance", "Results", "Fees"];
  const widths = [64, 82, 48, 71];
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 p-4 text-[10px] text-white sm:p-5"
    >
      <div className="flex items-center justify-between">
        <span className="font-medium tracking-wide">Cedar PPSIS</span>
        <span className="rounded-full bg-white/20 px-2.5 py-1">Proprietor view</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {tiles.map((t, i) => (
          <div key={t} className="rounded-xl border border-white/20 bg-white/15 p-2.5 backdrop-blur-sm">
            <div className="text-white/85">{t}</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/20">
              <div className="h-full rounded-full bg-white" style={{ width: `${widths[i]}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3 py-2"
          >
            <div className="h-1.5 w-20 rounded-full bg-white/50" />
            <div className="h-1.5 w-10 rounded-full bg-emerald-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectVisual({ project }) {
  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-[1.4rem] ring-1 ring-black/5 dark:ring-white/10">
      {project.visual === "probe" && <ProbeVisual />}
      {project.visual === "school" && <SchoolVisual />}
      {project.visual === "image" && (
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sections                                                                  */
/* -------------------------------------------------------------------------- */

function Hero({ onNavigate }) {
  const { muted, light } = useT();
  const latest = EXPERIENCE[0];

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] scroll-mt-24 items-center pb-28 pt-28 md:pb-16 md:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <HeroReveal index={0}>
            <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm">
              <span className="relative z-10 flex items-center gap-2">
                <i className="ga-pulse inline-block h-2 w-2 rounded-full bg-emerald-400" />
                Open to new opportunities
              </span>
            </span>
          </HeroReveal>

          <HeroReveal index={1}>
            <h1 className="mt-6 text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Godwin Ashiekaa
            </h1>
          </HeroReveal>

          <HeroReveal index={2}>
            <p
              className={cn(
                "mt-5 bg-gradient-to-r bg-clip-text text-xl font-medium text-transparent sm:text-2xl",
                light
                  ? "from-blue-600 via-indigo-500 to-fuchsia-500"
                  : "from-sky-300 via-indigo-300 to-fuchsia-300"
              )}
            >
              Frontend developer building fast, clear, well-crafted web products.
            </p>
          </HeroReveal>

          <HeroReveal index={3}>
            <p className={cn("mt-5 max-w-xl text-base leading-8 sm:text-lg", muted)}>
              I am an Information Technology student at Bayero University Kano who
              builds client and product interfaces with React, Next.js, and
              TypeScript.
            </p>
          </HeroReveal>

          <HeroReveal index={4} className="mt-8 flex flex-wrap gap-3">
            <Btn
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("projects");
              }}
            >
              View projects
            </Btn>
            <Btn href={RESUME_HREF} download variant="ghost">
              <DownloadIcon />
              Download résumé
            </Btn>
            <Btn
              href="#contact"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
            >
              Contact me
            </Btn>
          </HeroReveal>
        </div>

        <HeroReveal index={3} className="hidden lg:block">
          <div className="relative mx-auto max-w-sm space-y-5">
            <div className="ga-float">
              <GlassCard radius="rounded-[1.8rem]" className="p-6">
                <p className={cn("text-sm", muted)}>Most recent role</p>
                <p className="mt-1 text-lg font-semibold">{latest.role}</p>
                <p className={cn("text-sm", muted)}>{latest.org}</p>
              </GlassCard>
            </div>
            <div className="ga-float-slow ml-8">
              <GlassCard radius="rounded-[1.8rem]" className="p-6">
                <p className={cn("text-sm", muted)}>Studying</p>
                <p className="mt-1 text-lg font-semibold">{EDUCATION.degree}</p>
                <p className={cn("text-sm", muted)}>{EDUCATION.school}</p>
              </GlassCard>
            </div>
            <div className="ga-float">
              <GlassCard radius="rounded-[1.8rem]" className="p-6">
                <p className={cn("text-sm", muted)}>Based in</p>
                <p className="mt-1 text-lg font-semibold">Kano, Nigeria</p>
                <p className={cn("text-sm", muted)}>Open to remote work</p>
              </GlassCard>
            </div>
          </div>
        </HeroReveal>
      </div>
    </section>
  );
}

function About() {
  const { muted } = useT();
  const projectCount = FEATURED.length + MORE.length;
  const toolCount = SKILLS.reduce((n, g) => n + g.items.length, 0);

  return (
    <Section
      id="about"
      title="About"
      blurb="A student developer who ships real work alongside his degree."
    >
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <GlassCard className="h-full p-7 md:p-9">
            <div className={cn("space-y-5 leading-8", muted)}>
              <p>
                I am a third-year Information Technology student at Bayero
                University Kano, based in Kano, Nigeria. Alongside my degree I
                build websites and web apps for clients and for my own portfolio.
              </p>
              <p>
                My day-to-day stack is React, Next.js, TypeScript, and
                TailwindCSS, backed by Node.js and PostgreSQL or MongoDB when a
                project needs its own API and database. I care about responsive
                layouts, clear interfaces, and code that is easy to extend.
              </p>
              <p>
                I have led product development for an early-stage data company
                and completed industrial training at a broadband provider, so I
                am used to working with real requirements and real deadlines.
              </p>
            </div>
          </GlassCard>
        </Reveal>

        <div className="grid gap-6">
          <Reveal delay={0.08}>
            <GlassCard radius="rounded-[1.8rem]" className="p-6">
              <dl className="grid grid-cols-3 gap-4 text-center">
                {[
                  [projectCount, "Projects"],
                  [EXPERIENCE.length, "Roles"],
                  [toolCount, "Tools"],
                ].map(([n, label]) => (
                  <div key={label}>
                    <dt className={cn("text-sm", muted)}>{label}</dt>
                    <dd className="mt-1 text-3xl font-semibold">{n}</dd>
                  </div>
                ))}
              </dl>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.16}>
            <GlassCard radius="rounded-[1.8rem]" className="p-6">
              <p className="text-lg font-semibold">{EDUCATION.degree}</p>
              <p className={cn("mt-1 text-sm", muted)}>
                {EDUCATION.school}, {EDUCATION.period}
              </p>
              <div className="mt-4">
                <TagList tags={EDUCATION.coursework} />
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  const { muted, faint, accent } = useT();
  return (
    <Section
      id="experience"
      title="Experience"
      blurb="Product leadership and industrial training, with independent engineering work throughout."
    >
      <ol className="relative space-y-6 pl-8 md:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-3 left-[5px] top-3 w-px bg-gradient-to-b from-blue-400/70 via-indigo-400/40 to-transparent md:left-[7px]"
        />
        {EXPERIENCE.map((job, i) => (
          <li key={job.role} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-8 top-9 h-[11px] w-[11px] rounded-full bg-blue-500 shadow-[0_0_0_5px_rgba(59,130,246,0.22)] md:-left-10 md:h-[15px] md:w-[15px]"
            />
            <Reveal delay={i * 0.08}>
              <GlassCard interactive radius="rounded-[1.8rem]" className="p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                  <div>
                    <h3 className="text-xl font-semibold md:text-2xl">{job.role}</h3>
                    <p className={cn("mt-1 font-medium", accent)}>{job.org}</p>
                  </div>
                  <div className={cn("text-sm md:text-right", faint)}>
                    <p>{job.period}</p>
                    <p>{job.place}</p>
                  </div>
                </div>
                <ul className={cn("mt-5 space-y-3 leading-7", muted)}>
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-blue-500"
                      />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function FeaturedCard({ project, index }) {
  const { muted, faint } = useT();
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <GlassCard interactive className="p-4 md:p-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
          <div className={cn(flip && "lg:order-2")}>
            <ProjectVisual project={project} />
          </div>
          <div className="px-1 pb-2 md:px-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone={project.badge.tone}>{project.badge.label}</Badge>
              <span className={cn("text-sm", faint)}>{project.note}</span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold leading-tight md:text-3xl">
              {project.title}
            </h3>
            <p className={cn("mt-3 leading-7", muted)}>{project.summary}</p>
            <ul className={cn("mt-5 space-y-2.5 text-[0.95rem] leading-7", muted)}>
              {project.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-blue-500"
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TagList tags={project.tags} />
            </div>
            {project.links.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href} label={l.label} variant="ghost">
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </Reveal>
  );
}

function MoreCard({ project, index }) {
  const { muted } = useT();
  return (
    <Reveal delay={Math.min(index * 0.07, 0.28)} className="h-full">
      <GlassCard interactive radius="rounded-[1.8rem]" className="h-full">
        <div className="flex h-full flex-col p-4">
          <div className="aspect-[16/10] overflow-hidden rounded-[1.2rem] bg-slate-300/30 ring-1 ring-black/5 dark:ring-white/10">
            <img
              src={project.image}
              alt={`${project.title} preview`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition duration-700 ease-out hover:scale-[1.04]"
            />
          </div>
          <div className="flex flex-1 flex-col px-1.5 pb-1.5 pt-5">
            <div>
              <Badge tone={project.badge.tone}>{project.badge.label}</Badge>
            </div>
            <h3 className="mt-3 text-xl font-semibold leading-snug">{project.title}</h3>
            <p className={cn("mt-2 flex-1 text-[0.95rem] leading-7", muted)}>
              {project.summary}
            </p>
            <div className="mt-4">
              <TagList tags={project.tags} />
            </div>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <ExternalLink href={project.live} label={`View ${project.title} live`}>
                Live site
              </ExternalLink>
              <ExternalLink
                href={project.repo}
                label={`View ${project.title} source code on GitHub`}
                variant="ghost"
              >
                Code
              </ExternalLink>
            </div>
          </div>
        </div>
      </GlassCard>
    </Reveal>
  );
}

function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      blurb="Client work, products in progress, and focused builds."
    >
      <div className="space-y-8 md:space-y-10">
        {FEATURED.map((p, i) => (
          <FeaturedCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <Reveal className="mt-16 md:mt-20">
        <h3 className="text-2xl font-semibold md:text-3xl">More work</h3>
      </Reveal>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {MORE.map((p, i) => (
          <MoreCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      blurb="The tools I use to design, build, test, and ship."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group, i) => (
          <Reveal key={group.title} delay={Math.min(i * 0.07, 0.3)}>
            <GlassCard interactive radius="rounded-[1.8rem]" className="h-full p-6">
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="mt-4">
                <TagList tags={group.items} />
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ContactRow({ label, value, href, external = true }) {
  const { faint } = useT();
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition duration-300 hover:brightness-110"
      style={{ background: "var(--chip-bg)", borderColor: "var(--chip-border)" }}
    >
      <span className="min-w-0">
        <span className={cn("block text-xs", faint)}>{label}</span>
        <span className="block truncate text-[0.95rem] font-medium">{value}</span>
      </span>
      <span className="flex-none transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <ArrowUpRight />
      </span>
    </a>
  );
}

function Contact() {
  const { muted, light } = useT();
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      title="Contact"
      blurb="Have a project, a role, or a question? Send a message and I will reply by email."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-2">
          <GlassCard className="h-full p-6 md:p-8">
            <div className="space-y-3">
              <ContactRow label="Email" value={EMAIL} href={`mailto:${EMAIL}`} external={false} />
              <ContactRow label="GitHub" value="github.com/Godwinash" href={GITHUB} />
              <ContactRow label="LinkedIn" value="Godwin Ashiekaa" href={LINKEDIN} />
            </div>
            <div className="mt-6">
              <Btn href={RESUME_HREF} download variant="ghost" className="w-full">
                <DownloadIcon />
                Download résumé
              </Btn>
            </div>
            <p className={cn("mt-5 text-sm leading-6", muted)}>
              Based in Kano, Nigeria, and available for remote work.
            </p>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-3">
          <GlassCard className="p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Name
                  <input
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="ga-field mt-2"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="ga-field mt-2"
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Message
                <textarea
                  name="message"
                  required
                  rows={6}
                  placeholder="Tell me about your project or role"
                  className="ga-field mt-2 resize-y"
                />
              </label>

              <div className="flex flex-wrap items-center gap-4">
                <Btn type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"}
                </Btn>
                <p role="status" aria-live="polite" className="text-sm">
                  {status === "success" && (
                    <span className={light ? "text-emerald-700" : "text-emerald-300"}>
                      Message sent. I will get back to you soon.
                    </span>
                  )}
                  {status === "error" && (
                    <span className={light ? "text-rose-700" : "text-rose-300"}>
                      Message not sent. Check your connection and try again, or email me directly.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </GlassCard>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer({ onNavigate }) {
  const { faint } = useT();
  return (
    <footer className="px-5 pb-32 pt-6 md:px-8 md:pb-12">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 text-sm">
        <p className={faint}>© {new Date().getFullYear()} Godwin Ashiekaa</p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className={cn("transition duration-300 hover:opacity-70", faint)}
        >
          Back to top
        </a>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

export default function App() {
  const [theme, toggleTheme] = useTheme();
  const tokens = useMemo(() => makeTokens(theme), [theme]);
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const { active, goTo } = useScrollSpy(ids);

  return (
    <ThemeCtx.Provider value={tokens}>
      <style>{GLOBAL_CSS}</style>
      <div
        className="ga-root relative isolate min-h-screen overflow-x-clip antialiased"
        data-theme={theme}
        style={{ fontFamily: FONT_STACK }}
      >
        <ScrollProgress />
        <Background />
        <Navbar
          activeSection={active}
          onNavigate={goTo}
          onToggleTheme={toggleTheme}
        />
        <main>
          <Hero onNavigate={goTo} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer onNavigate={goTo} />
      </div>
    </ThemeCtx.Provider>
  );
}
