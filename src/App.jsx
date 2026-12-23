import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { createPortal } from "react-dom";

/* -------------------------------------------------------------------------- */
/*  Content                                                                   */
/* -------------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1];
const FONT_STACK =
  '"Geist", ui-sans-serif, -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", sans-serif';

const RESUME_HREF = "/documents/Godwin_Ashiekaa(1).pdf";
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
  period: "2023 to 2027, in progress",
  coursework: [
    "Software Engineering",
    "Systems Analysis and Design",
    "Object-Oriented Programming",
    "Data Structures and Algorithms",
    "Net-Centric Computing",
  ],
};

/*
  Five projects, chosen for frontend and product roles:
  - Checkit: the cleanest proof of engineering habits (SSR, URL state, tests)
  - Forensic Probe: real client work, live, with a public repo
  - Cedar PPSIS: system and database design at school-management scale
  - AgencyFlow: full-stack auth and role-based access
  - Lamisking: a shipped client site
*/
const PROJECTS = [
  {
    id: "checkit",
    visual: "image",
    image: "/images/checkit.png",
    imageAlt: "Checkit Product Explorer interface",
    title: "Checkit Product Explorer",
    badge: { label: "Frontend assessment live", tone: "green" },
    note: "Mid-level frontend role",
    summary:
      "A product exploration interface built as a frontend assessment for a mid-level frontend role, focused on clean data presentation, responsive layout, and polish.",
    highlights: [
      "Server-rendered listings and detail pages, with debounced search, category filter, and pagination held in the URL so every view can be shared.",
      "Loading skeletons, empty states, and error handling on a grid that adapts from phone to desktop.",
      "Strict TypeScript, a central API layer, cached fetches, and component tests with Vitest.",
    ],
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Vitest", "Vercel"],
    links: [
      { label: "Live site", href: "https://frontend-assessment-godwin.vercel.app" },
      { label: "Code", href: "https://github.com/Godwinash/frontend-assessment-godwin" },
    ],
  },
  {
    id: "forensic-probe",
    visual: "probe",
    title: "Forensic Probe Dashboard",
    badge: { label: "Company's site", tone: "slate" },
    note: "African Data Strategist. Private and published",
    summary:
      "An executive dashboard for monitoring high-velocity operational and financial data, built to surface anomalies and potential data or revenue leakage.",
    highlights: [
      "A real-time “Strike-Zone” indicator flags critical logic anomalies for immediate investigation.",
      "Interactive visualizations and monitoring views designed for fast executive decisions.",
      "High-contrast dark interface, structured to connect to more data sources and forensic workflows.",
    ],
    tags: ["React", "Recharts", "Data visualization", "Real-time monitoring", "Dark UI"],
    /*links: [
      { label: "Live demo", href: "https://forensic-probe.vercel.app" },
      { label: "Code", href: "https://github.com/Godwinash/forensic-probe" },
    ],*/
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
    badge: { label: "Live site", tone: "green" },
    note: "Private build, already published",
    summary:
      "A client and workflow management system for agencies to organize tasks, track business income, and monitor client engagement.",
    highlights: [
      "Dashboards for tracking client interactions, leads, and project tasks.",
      "JWT authentication with role-based access for admins and staff, plus structured data management.",
      "Architecture planned to grow into analytics and automation features.",
    ],
    tags: ["React", "TailwindCSS", "Node.js", "JWT", "MongoDB", "Vite"],
    links: [],
  },
  {
    id: "lamisking",
    visual: "image",
    image: "/images/lamisking.png",
    imageAlt: "Lamisking Pixiesalon and Spa website preview",
    title: "Lamisking Pixiesalon and Spa",
    badge: { label: "Live client site", tone: "green" },
    note: "Wuse, Abuja",
    summary:
      "Website for a pixie-cut specialist salon and spa in Wuse, Abuja, presenting its story and services in a clean, responsive layout.",
    highlights: [],
    tags: ["Next.js", "TypeScript", "TailwindCSS", "Vercel"],
    links: [
      { label: "Live site", href: "https://lamisking-pixiesalon.vercel.app/" },
      { label: "Code", href: "https://github.com/Godwinash/lamisking-pixiesalon" },
    ],
  },
];

const SKILLS = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "TailwindCSS", "Vite", "HTML5", "CSS3"],
  },
  {
    title: "Backend and APIs",
    items: ["Python", "Node.js", "Express.js", "REST APIs", "GraphQL", "JWT authentication"],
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
    items: ["Git", "GitHub", "VS Code", "Chrome DevTools", "Postman", "BrowserStack", "Jira"],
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
/*  Environment and helpers                                                   */
/* -------------------------------------------------------------------------- */

const cn = (...c) => c.filter(Boolean).join(" ");
const getThemeByHour = (h) => (h >= 7 && h < 19 ? "light" : "dark");

/*
  Refraction uses an SVG displacement map inside backdrop-filter. Only
  Chromium browsers can run url() filters on backdrop-filter, so everywhere
  else the glass falls back to a clear blur with the same rim and shading.
*/
function detectRefraction() {
  if (typeof window === "undefined") return false;
  const ua = navigator.userAgent;
  const chromium =
    /Chrome\/|Chromium\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua);
  const reduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
  return chromium && !reduced;
}

const EnvCtx = createContext({ theme: "light", canRefract: false });
const useEnv = () => useContext(EnvCtx);

/* -------------------------------------------------------------------------- */
/*  Liquid glass engine                                                       */
/* -------------------------------------------------------------------------- */

/*
  Builds a displacement map for a rounded rectangle (or circle) of w x h.
  Near the edge ("bezel") each pixel samples from further inside the shape,
  which bends whatever sits behind the glass the way a thick lens does.
  `magnify` adds a gentle pull toward the centre for lens-style elements.
  R and G carry the x and y offset (128 = no shift).
*/
function buildMap(w, h, radius, bezel, magnify) {
  const k = Math.min(1, Math.sqrt(52000 / (w * h)));
  const cw = Math.max(2, Math.round(w * k));
  const ch = Math.max(2, Math.round(h * k));
  const canvas = document.createElement("canvas");
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(cw, ch);
  const data = img.data;

  const hw = w / 2;
  const hh = h / 2;
  const rr = Math.min(radius, hw, hh);
  const reach = Math.max(hw, hh);

  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const px = (x + 0.5) / k - hw;
      const py = (y + 0.5) / k - hh;
      const qx = Math.abs(px) - (hw - rr);
      const qy = Math.abs(py) - (hh - rr);
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const out = Math.hypot(ox, oy);
      const sd = out + Math.min(Math.max(qx, qy), 0) - rr;
      const d = -sd;

      let vx = 0;
      let vy = 0;
      if (d >= 0) {
        let nx;
        let ny;
        if (qx > 0 && qy > 0) {
          nx = (Math.sign(px) * ox) / out;
          ny = (Math.sign(py) * oy) / out;
        } else if (qx > qy) {
          nx = Math.sign(px);
          ny = 0;
        } else {
          nx = 0;
          ny = Math.sign(py);
        }
        const t = Math.min(d / bezel, 1);
        const pull = Math.pow(1 - t, 2.2);
        vx -= nx * pull;
        vy -= ny * pull;
        if (magnify) {
          vx -= (px / reach) * magnify;
          vy -= (py / reach) * magnify;
        }
      }
      vx = Math.max(-1, Math.min(1, vx));
      vy = Math.max(-1, Math.min(1, vy));

      const i = (y * cw + x) * 4;
      data[i] = Math.round(128 + 127 * vx);
      data[i + 1] = Math.round(128 + 127 * vy);
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

const CH_R = "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0";
const CH_G = "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0";
const CH_B = "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0";

function useLiquid({ enabled, radius, bezel, depth, magnify, aberration, blur }) {
  const { canRefract } = useEnv();
  const raw = useId();
  const id = `lg${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  const ref = useRef(null);
  const [box, setBox] = useState(null);
  const active = enabled && canRefract;

  useLayoutEffect(() => {
    if (!active) return undefined;
    const el = ref.current;
    if (!el) return undefined;
    const read = () => {
      const w = Math.round(el.offsetWidth);
      const h = Math.round(el.offsetHeight);
      setBox((p) => (p && p.w === w && p.h === h ? p : { w, h }));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [active]);

  const url = useMemo(() => {
    if (!active || !box || box.w < 8 || box.h < 8) return null;
    const r = radius === "pill" ? Math.min(box.w, box.h) / 2 : radius;
    return buildMap(box.w, box.h, r, bezel, magnify);
  }, [active, box, radius, bezel, magnify]);

  if (!url) return { ref, style: undefined, defs: null };

  const scale = bezel * depth * 0.55 * 2;
  const filterValue = `url(#${id}) blur(${blur}px) saturate(175%) brightness(1.06)`;

  const defs = createPortal(
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
    >
      <defs>
        <filter
          id={id}
          x="0"
          y="0"
          width={box.w}
          height={box.h}
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={url}
            x="0"
            y="0"
            width={box.w}
            height={box.h}
            preserveAspectRatio="none"
            result="map"
          />
          {aberration ? (
            <>
              <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" result="dr" />
              <feColorMatrix in="dr" type="matrix" values={CH_R} result="cr" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * 0.92} xChannelSelector="R" yChannelSelector="G" result="dg" />
              <feColorMatrix in="dg" type="matrix" values={CH_G} result="cg" />
              <feDisplacementMap in="SourceGraphic" in2="map" scale={scale * 0.84} xChannelSelector="R" yChannelSelector="G" result="db" />
              <feColorMatrix in="db" type="matrix" values={CH_B} result="cb" />
              <feBlend in="cr" in2="cg" mode="screen" result="rg" />
              <feBlend in="rg" in2="cb" mode="screen" />
            </>
          ) : (
            <feDisplacementMap in="SourceGraphic" in2="map" scale={scale} xChannelSelector="R" yChannelSelector="G" />
          )}
        </filter>
      </defs>
    </svg>,
    document.body
  );

  return {
    ref,
    defs,
    style: { backdropFilter: filterValue, WebkitBackdropFilter: filterValue },
  };
}

function Glass({
  as: As = "div",
  radius = 28,
  refract = false,
  bezel = 18,
  depth = 1,
  magnify = 0,
  aberration = false,
  blur = 2,
  spot = false,
  className = "",
  inner = "",
  style,
  children,
  ...rest
}) {
  const liquid = useLiquid({ enabled: refract, radius, bezel, depth, magnify, aberration, blur });

  const onMove = useCallback((e) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  return (
    <As
      ref={liquid.ref}
      className={cn("lg", className)}
      style={{
        borderRadius: radius === "pill" ? 9999 : radius,
        ...liquid.style,
        ...style,
      }}
      onPointerMove={spot ? onMove : undefined}
      {...rest}
    >
      {liquid.defs}
      <span className={cn("lg-in block", inner)}>{children}</span>
    </As>
  );
}

/* -------------------------------------------------------------------------- */
/*  Global CSS                                                                */
/* -------------------------------------------------------------------------- */

const GLOBAL_CSS = `
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@300..700&display=swap");

html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { margin: 0; }
::selection { background: rgba(10, 132, 255, 0.28); }

.ga-root {
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --blue: #0a84ff;
  color: var(--ink);
  font-feature-settings: "ss01", "cv11";
}

/* ---------- light ---------- */
.ga-root[data-theme="light"] {
  --ink: #0b1020;
  --ink-2: #3a4560;
  --ink-3: #66718c;
  --accent: #0a62d6;
  --hair: rgba(40, 56, 100, 0.13);
  --chip: rgba(255, 255, 255, 0.5);
  --soft: rgba(255, 255, 255, 0.55);
  --soft-hover: rgba(255, 255, 255, 0.85);
  --hover: rgba(255, 255, 255, 0.35);
  --grid: rgba(40, 70, 150, 0.1);
  --wall: linear-gradient(165deg, #e9f1ff 0%, #f3edff 46%, #ffeede 100%);
  --o1: rgba(74, 150, 255, 0.55);
  --o2: rgba(150, 128, 255, 0.42);
  --o3: rgba(255, 166, 120, 0.42);
  --o4: rgba(90, 220, 200, 0.34);

  --lg-fill: linear-gradient(150deg, rgba(255,255,255,0.34), rgba(255,255,255,0.1) 55%, rgba(255,255,255,0.2));
  --lg-gloss: rgba(255, 255, 255, 0.5);
  --lg-rim-a: rgba(255, 255, 255, 0.95);
  --lg-rim-b: rgba(255, 255, 255, 0.55);
  --lg-shadow:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.6),
    inset 1.5px 1.5px 0 -0.5px rgba(255, 255, 255, 0.95),
    inset -1px -1px 0 -0.5px rgba(255, 255, 255, 0.6),
    inset 0 0 24px rgba(255, 255, 255, 0.24),
    inset 0 -12px 20px -14px rgba(30, 60, 150, 0.22),
    0 1px 2px rgba(20, 40, 110, 0.06),
    0 22px 44px -16px rgba(20, 40, 110, 0.3);
  --lg-shadow-hover:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.7),
    inset 1.5px 1.5px 0 -0.5px rgba(255, 255, 255, 1),
    inset -1px -1px 0 -0.5px rgba(255, 255, 255, 0.7),
    inset 0 0 26px rgba(255, 255, 255, 0.3),
    inset 0 -12px 20px -14px rgba(30, 60, 150, 0.24),
    0 2px 4px rgba(20, 40, 110, 0.06),
    0 32px 60px -18px rgba(20, 40, 110, 0.38);
  --nav-text: #3a4560;
  --nav-active: #0b1020;
  --lens-fill: rgba(255, 255, 255, 0.62);
  --lens-shadow: inset 0 0 0 0.5px rgba(255,255,255,0.95), inset 1px 1px 0 rgba(255,255,255,1), 0 3px 12px rgba(20, 40, 110, 0.16);
  --field: rgba(255, 255, 255, 0.5);
  --field-line: rgba(40, 56, 100, 0.16);
  --placeholder: #7a849c;
}

/* ---------- dark ---------- */
.ga-root[data-theme="dark"] {
  --ink: #f2f5fb;
  --ink-2: #b4bed3;
  --ink-3: #8591aa;
  --accent: #7cc0ff;
  --hair: rgba(255, 255, 255, 0.11);
  --chip: rgba(255, 255, 255, 0.07);
  --soft: rgba(255, 255, 255, 0.09);
  --soft-hover: rgba(255, 255, 255, 0.16);
  --hover: rgba(255, 255, 255, 0.05);
  --grid: rgba(150, 180, 255, 0.09);
  --wall: linear-gradient(165deg, #05070f 0%, #0a0f24 55%, #0e0b1f 100%);
  --o1: rgba(37, 99, 235, 0.5);
  --o2: rgba(124, 58, 237, 0.38);
  --o3: rgba(234, 88, 12, 0.2);
  --o4: rgba(13, 148, 136, 0.3);

  --lg-fill: linear-gradient(150deg, rgba(255,255,255,0.13), rgba(255,255,255,0.03) 55%, rgba(255,255,255,0.08));
  --lg-gloss: rgba(160, 190, 255, 0.2);
  --lg-rim-a: rgba(255, 255, 255, 0.55);
  --lg-rim-b: rgba(255, 255, 255, 0.2);
  --lg-shadow:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.2),
    inset 1.5px 1.5px 0 -0.5px rgba(255, 255, 255, 0.55),
    inset -1px -1px 0 -0.5px rgba(255, 255, 255, 0.26),
    inset 0 0 24px rgba(255, 255, 255, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.3),
    0 26px 50px -18px rgba(0, 0, 0, 0.75);
  --lg-shadow-hover:
    inset 0 0 0 0.5px rgba(255, 255, 255, 0.26),
    inset 1.5px 1.5px 0 -0.5px rgba(255, 255, 255, 0.65),
    inset -1px -1px 0 -0.5px rgba(255, 255, 255, 0.3),
    inset 0 0 28px rgba(255, 255, 255, 0.08),
    0 2px 4px rgba(0, 0, 0, 0.3),
    0 36px 64px -20px rgba(0, 0, 0, 0.85);
  --nav-text: #b4bed3;
  --nav-active: #ffffff;
  --lens-fill: rgba(255, 255, 255, 0.17);
  --lens-shadow: inset 0 0 0 0.5px rgba(255,255,255,0.32), inset 1px 1px 0 rgba(255,255,255,0.42), 0 4px 14px rgba(0, 0, 0, 0.45);
  --field: rgba(255, 255, 255, 0.06);
  --field-line: rgba(255, 255, 255, 0.15);
  --placeholder: #8591aa;
}

.t-ink { color: var(--ink); }
.t-2 { color: var(--ink-2); }
.t-3 { color: var(--ink-3); }
.t-accent { color: var(--accent); }

/* ---------- type ---------- */
.hero-title {
  font-size: clamp(3.5rem, 12.6vw, 10.75rem);
  line-height: 0.9;
  letter-spacing: -0.05em;
  font-weight: 600;
  margin: 0;
}
.h2 {
  font-size: clamp(2.25rem, 5.2vw, 3.9rem);
  line-height: 1.02;
  letter-spacing: -0.04em;
  font-weight: 600;
  margin: 0;
}
.h3 { letter-spacing: -0.025em; font-weight: 600; }

/* ---------- liquid glass surface ---------- */
.lg {
  --lg-blur: 12px;
  position: relative;
  isolation: isolate;
  background: var(--lg-fill);
  -webkit-backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.05);
  backdrop-filter: blur(var(--lg-blur)) saturate(180%) brightness(1.05);
  box-shadow: var(--lg-shadow);
  transition: transform 0.6s var(--ease), box-shadow 0.6s var(--ease);
}
.lg::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1.25px;
  background: linear-gradient(140deg, var(--lg-rim-a) 0%, transparent 30%, transparent 68%, var(--lg-rim-b) 100%);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  pointer-events: none;
  z-index: 1;
}
.lg::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 1;
  background: radial-gradient(140% 90% at var(--mx, 14%) var(--my, -12%), var(--lg-gloss), transparent 58%);
}
.lg-in { position: relative; z-index: 2; border-radius: inherit; }
.lg-card { --lg-blur: 26px; }
.lg-nav { --lg-blur: 20px; }

@media (hover: hover) {
  .lg-lift:hover { transform: translateY(-4px); box-shadow: var(--lg-shadow-hover); }
}

/* ---------- navigation ---------- */
.nav-link {
  position: relative;
  color: var(--nav-text);
  transition: color 0.35s var(--ease);
  -webkit-tap-highlight-color: transparent;
}
.nav-link:hover { color: var(--ink); }
.nav-link[aria-current="true"] { color: var(--nav-active); }
.lens {
  background: var(--lens-fill);
  box-shadow: var(--lens-shadow);
  -webkit-backdrop-filter: blur(6px) saturate(170%) brightness(1.08);
  backdrop-filter: blur(6px) saturate(170%) brightness(1.08);
}
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  color: var(--nav-text);
  cursor: pointer;
  transition: color 0.3s, transform 0.4s var(--ease);
}
.icon-btn:hover { color: var(--ink); }
.icon-btn:active { transform: scale(0.9); }

/* ---------- controls ---------- */
.btn-solid {
  color: #fff;
  border: 0;
  cursor: pointer;
  background: linear-gradient(180deg, #5db0ff 0%, #0a84ff 52%, #0a68f2 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    inset 0 -1px 0 rgba(0, 40, 130, 0.28),
    0 14px 28px -12px rgba(10, 132, 255, 0.75);
  transition: filter 0.3s, box-shadow 0.4s var(--ease);
}
.btn-solid:hover { filter: brightness(1.07); }
.btn-solid[disabled] { opacity: 0.65; cursor: progress; }
.btn-soft {
  color: var(--ink);
  border: 0;
  cursor: pointer;
  background: var(--soft);
  box-shadow: inset 0 0 0 0.5px var(--hair), inset 0 1px 0 rgba(255, 255, 255, 0.35);
  transition: background 0.3s;
}
.btn-soft:hover { background: var(--soft-hover); }
.btn-glass { display: inline-flex; color: var(--ink); cursor: pointer; border: 0; padding: 0; --lg-blur: 8px; }

.chip {
  display: inline-flex;
  align-items: center;
  padding: 0.24rem 0.72rem;
  border-radius: 9999px;
  font-size: 0.8rem;
  line-height: 1.2rem;
  color: var(--ink-2);
  background: var(--chip);
  box-shadow: inset 0 0 0 0.5px var(--hair);
}
.chip-hero { gap: 0.5rem; padding: 0.375rem 1rem 0.375rem 0.75rem; font-size: 0.85rem; }
.pill {
  display: inline-flex;
  align-items: center;
  padding: 0.28rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}
.ga-root[data-theme="light"] .pill-blue { background: rgba(10, 132, 255, 0.12); color: #0a5fd1; }
.ga-root[data-theme="light"] .pill-green { background: rgba(52, 199, 89, 0.16); color: #167a35; }
.ga-root[data-theme="light"] .pill-slate { background: rgba(60, 70, 100, 0.1); color: #3b4560; }
.ga-root[data-theme="dark"] .pill-blue { background: rgba(10, 132, 255, 0.24); color: #9cceff; }
.ga-root[data-theme="dark"] .pill-green { background: rgba(52, 199, 89, 0.2); color: #86e3a6; }
.ga-root[data-theme="dark"] .pill-slate { background: rgba(255, 255, 255, 0.1); color: #cbd5e1; }

.field {
  width: 100%;
  margin-top: 0.5rem;
  border: 0;
  border-radius: 1.1rem;
  padding: 0.9rem 1rem;
  font: inherit;
  font-size: 0.95rem;
  color: var(--ink);
  background: var(--field);
  box-shadow: inset 0 0 0 1px var(--field-line);
  transition: box-shadow 0.3s, background 0.3s;
}
.field::placeholder { color: var(--placeholder); }
.field:focus { outline: none; box-shadow: inset 0 0 0 1.5px #0a84ff, 0 0 0 4px rgba(10, 132, 255, 0.2); }

.ga-root[data-theme="light"] .msg-ok { color: #167a35; }
.ga-root[data-theme="light"] .msg-err { color: #b4233f; }
.ga-root[data-theme="dark"] .msg-ok { color: #86e3a6; }
.ga-root[data-theme="dark"] .msg-err { color: #fda4af; }

.media { box-shadow: 0 0 0 1px var(--hair); background: var(--chip); }

a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
  outline: 2px solid #4da3ff;
  outline-offset: 3px;
}

/* ---------- wallpaper ---------- */
.wall { background: var(--wall); }
.wall-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--grid) 1px, transparent 1px),
    linear-gradient(90deg, var(--grid) 1px, transparent 1px);
  background-size: 56px 56px;
  -webkit-mask-image: radial-gradient(120% 90% at 50% 25%, #000 25%, transparent 82%);
  mask-image: radial-gradient(120% 90% at 50% 25%, #000 25%, transparent 82%);
}
.orb { position: absolute; border-radius: 9999px; filter: blur(80px); will-change: transform; animation: orb 26s ease-in-out infinite; }
@keyframes orb {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(48px, -36px, 0) scale(1.1); }
}
@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.4; transform: scale(1.6); }
}
.pulse { animation: pulse 2.2s ease-in-out infinite; }

/* ---------- fallbacks ---------- */
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .ga-root[data-theme="light"] .lg { background: rgba(255, 255, 255, 0.82); }
  .ga-root[data-theme="dark"] .lg { background: rgba(24, 28, 48, 0.9); }
}
@media (prefers-reduced-transparency: reduce) {
  .ga-root[data-theme="light"] .lg { background: rgba(255, 255, 255, 0.9); }
  .ga-root[data-theme="dark"] .lg { background: rgba(22, 26, 44, 0.95); }
  .lg, .lens { -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .orb, .pulse { animation: none; }
  .lg, .lg-lift:hover { transition: none; transform: none; }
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
    document.documentElement.style.backgroundColor = theme === "light" ? "#eef2fb" : "#070a14";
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
  Scroll spy: the active tab is the last section whose top has crossed a
  reading line near the top of the viewport. That works for sections of any
  height (the old observer thresholds failed on tall ones like Projects).
  Top of page is always Home, bottom of page is always the last section, and a
  tapped tab stays locked until the smooth scroll settles.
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

function Svg({ children, size = 18, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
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
  <Svg>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </Svg>
);
const MoonIcon = () => (
  <Svg>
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
      <rect x="3" y="3" width="7" height="7" rx="1.6" />
      <rect x="14" y="3" width="7" height="7" rx="1.6" />
      <rect x="3" y="14" width="7" height="7" rx="1.6" />
      <rect x="14" y="14" width="7" height="7" rx="1.6" />
    </Svg>
  ),
  skills: (
    <Svg size={20}>
      <path d="m12 3 9 5-9 5-9-5 9-5zM3 13l9 5 9-5" />
    </Svg>
  ),
  contact: (
    <Svg size={20}>
      <rect x="3" y="5" width="18" height="14" rx="2.4" />
      <path d="m3 7 9 6 9-6" />
    </Svg>
  ),
};

/* -------------------------------------------------------------------------- */
/*  Primitives                                                                */
/* -------------------------------------------------------------------------- */

function Wrap({ className = "", children }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1180px] px-5 sm:px-8", className)}>
      {children}
    </div>
  );
}

/*
  Glass cannot sit under a fading ancestor: while opacity is below 1 the
  backdrop blur and refraction switch off, then snap on. So wrappers around
  glass only rise (fade=false). Plain text can fade.
*/
function Reveal({ children, delay = 0, y = 26, fade = false, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : fade ? { opacity: 0, y } : { y }}
      whileInView={fade ? { opacity: 1, y: 0 } : { y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function Btn({ variant = "solid", size = "md", refract = false, className = "", children, ...rest }) {
  const isLink = Boolean(rest.href);
  const Tag = isLink ? motion.a : motion.button;
  const pad = size === "sm" ? "h-9 px-4 text-[0.85rem]" : "h-12 px-6 text-[0.95rem]";
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap select-none";
  const tap = {
    whileTap: { scale: 0.965 },
    transition: { type: "spring", stiffness: 520, damping: 30 },
  };

  if (variant === "glass") {
    return (
      <Glass
        as={Tag}
        radius="pill"
        refract={refract}
        bezel={14}
        depth={0.8}
        blur={3}
        className={cn("btn-glass", className)}
        inner={cn(base, pad)}
        {...tap}
        {...rest}
      >
        {children}
      </Glass>
    );
  }
  return (
    <Tag
      className={cn(base, pad, variant === "solid" ? "btn-solid" : "btn-soft", className)}
      {...tap}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function LinkBtn({ href, children, variant = "soft" }) {
  return (
    <Btn href={href} target="_blank" rel="noopener noreferrer" variant={variant} size="sm">
      {children}
      <ArrowUpRight />
    </Btn>
  );
}

function Tags({ tags }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items, className = "" }) {
  return (
    <ul className={cn("space-y-2.5 leading-7 t-2", className)}>
      {items.map((p) => (
        <li key={p} className="flex gap-3">
          <span aria-hidden="true" className="mt-[0.8em] h-1 w-1 flex-none rounded-full bg-current opacity-50" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

function Section({ id, title, blurb, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 md:py-28">
      <Wrap>
        <Reveal fade>
          <div className="max-w-2xl">
            <h2 className="h2">{title}</h2>
            {blurb && <p className="t-2 mt-4 text-lg leading-8">{blurb}</p>}
          </div>
        </Reveal>
        <div className="mt-12 md:mt-14">{children}</div>
      </Wrap>
    </section>
  );
}

/* A grouped list, like iOS Settings: one glass sheet, rows split by hairlines. */
function Group({ className = "", children, ...rest }) {
  return (
    <Glass
      radius={30}
      className={cn("lg-card", className)}
      inner="block divide-y divide-[color:var(--hair)]"
      {...rest}
    >
      {children}
    </Glass>
  );
}

/* -------------------------------------------------------------------------- */
/*  Wallpaper                                                                 */
/* -------------------------------------------------------------------------- */

function Wallpaper() {
  const orbs = [
    { c: "var(--o1)", s: 560, top: "-12%", left: "-10%", d: "0s" },
    { c: "var(--o2)", s: 500, top: "26%", left: "66%", d: "-8s" },
    { c: "var(--o3)", s: 460, top: "70%", left: "-6%", d: "-15s" },
    { c: "var(--o4)", s: 420, top: "78%", left: "70%", d: "-4s" },
  ];
  return (
    <div aria-hidden="true" className="wall pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {orbs.map((o, i) => (
        <span
          key={i}
          className="orb"
          style={{ width: o.s, height: o.s, top: o.top, left: o.left, background: o.c, animationDelay: o.d }}
        />
      ))}
      <div className="wall-grid" />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Navigation                                                                */
/* -------------------------------------------------------------------------- */

const LENS_SPRING = { type: "spring", stiffness: 420, damping: 36, mass: 0.9 };

function ThemeToggle({ onToggle, theme }) {
  const light = theme === "light";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      className="icon-btn rounded-full"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -70, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="inline-flex"
      >
        {light ? <MoonIcon /> : <SunIcon />}
      </motion.span>
    </button>
  );
}

function Navbar({ activeSection, onNavigate, onToggleTheme }) {
  const { theme } = useEnv();
  const go = (id) => (e) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <>
      {/* Desktop capsule */}
      <header className="fixed inset-x-0 top-4 z-50 hidden justify-center px-4 md:flex">
        <Glass
          radius="pill"
          refract
          bezel={20}
          depth={0.75}
          blur={2}
          className="lg-nav w-full max-w-[860px]"
          inner="flex items-center justify-between gap-3 py-2 pl-6 pr-2"
        >
          <a href="#home" onClick={go("home")} aria-label="Godwin Ashiekaa, back to top" className="text-sm font-semibold tracking-[0.22em]">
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
                  onClick={go(item.id)}
                  className="nav-link inline-flex h-10 items-center rounded-full px-4 text-[0.9rem] font-medium"
                >
                  {isActive && (
                    <motion.span
                      layoutId="lens-desktop"
                      transition={LENS_SPRING}
                      className="lens absolute inset-0 rounded-full"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <ThemeToggle onToggle={onToggleTheme} theme={theme} />
            <Btn href={RESUME_HREF} download size="sm">
              Résumé
            </Btn>
          </div>
        </Glass>
      </header>

      {/* Mobile top controls */}
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 pt-[max(0.75rem,env(safe-area-inset-top))] md:hidden">
        <Glass
          as="a"
          href="#home"
          onClick={go("home")}
          aria-label="Godwin Ashiekaa, back to top"
          radius="pill"
          refract
          bezel={14}
          depth={0.8}
          blur={2}
          className="lg-nav"
          inner="flex h-11 items-center px-5 text-sm font-semibold tracking-[0.22em]"
        >
          G.A
        </Glass>
        <Glass
          radius="pill"
          refract
          bezel={14}
          depth={0.8}
          blur={2}
          className="lg-nav"
          inner="flex items-center p-0.5"
        >
          <ThemeToggle onToggle={onToggleTheme} theme={theme} />
          <a href={RESUME_HREF} download aria-label="Download résumé" className="icon-btn rounded-full">
            <DownloadIcon />
          </a>
        </Glass>
      </header>

      {/* Mobile tab bar */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
      >
        <Glass
          radius="pill"
          refract
          bezel={20}
          depth={0.75}
          blur={2}
          className="lg-nav w-full max-w-md"
          inner="block p-1.5"
        >
          <ul className="grid grid-cols-6 gap-0.5">
            {NAV.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={go(item.id)}
                    className="nav-link flex flex-col items-center gap-0.5 rounded-full px-1 py-2 text-[10.5px] font-medium"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="lens-mobile"
                        transition={LENS_SPRING}
                        className="lens absolute inset-0 rounded-full"
                      />
                    )}
                    <span className="relative z-10">{NAV_ICONS[item.id]}</span>
                    <span className="relative z-10">{item.short}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Glass>
      </nav>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function HeroLens({ sectionRef, stageRef }) {
  const reduce = useReducedMotion();
  const [size, setSize] = useState(0);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 130, damping: 20, mass: 0.7 });
  const sy = useSpring(y, { stiffness: 130, damping: 20, mass: 0.7 });

  useEffect(() => {
    const sec = sectionRef.current;
    const stage = stageRef.current;
    if (!sec || !stage) return undefined;

    const S = window.innerWidth < 640 ? 150 : 228;
    const a = sec.getBoundingClientRect();
    const b = stage.getBoundingClientRect();
    const x0 = b.left - a.left;
    const y0 = b.top - a.top;
    const startX = x0 + b.width * 0.62 - S / 2;
    const startY = y0 + b.height * 0.46 - S / 2;

    x.set(startX);
    y.set(startY);
    if (sx.jump) sx.jump(startX);
    else sx.set(startX);
    if (sy.jump) sy.jump(startY);
    else sy.set(startY);
    setSize(S);

    if (reduce) return undefined;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      const move = (e) => {
        const r = sec.getBoundingClientRect();
        x.set(e.clientX - r.left - S / 2);
        y.set(e.clientY - r.top - S / 2);
      };
      sec.addEventListener("pointermove", move);
      return () => sec.removeEventListener("pointermove", move);
    }

    const cx = animate(
      x,
      [x0 + b.width * 0.12 - S / 2, x0 + b.width * 0.88 - S / 2, x0 + b.width * 0.12 - S / 2],
      { duration: 18, repeat: Infinity, ease: "easeInOut" }
    );
    const cy = animate(
      y,
      [y0 + b.height * 0.25 - S / 2, y0 + b.height * 0.7 - S / 2, y0 + b.height * 0.25 - S / 2],
      { duration: 13, repeat: Infinity, ease: "easeInOut" }
    );
    return () => {
      cx.stop();
      cy.stop();
    };
  }, [sectionRef, stageRef, reduce, x, y, sx, sy]);

  if (!size) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, width: size, height: size }}
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ duration: 1, ease: EASE, delay: 0.5 }}
      className="pointer-events-none absolute left-0 top-0 z-[5]"
    >
      <Glass
        radius="pill"
        refract
        aberration
        bezel={size * 0.3}
        depth={1}
        magnify={0.3}
        blur={1}
        className="h-full w-full"
        style={{ "--lg-blur": "3px" }}
      />
    </motion.div>
  );
}

function Hero({ onNavigate }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const reduce = useReducedMotion();

  const rise = (i, fade = true) => ({
    initial: reduce ? false : fade ? { opacity: 0, y: 22 } : { y: 22 },
    animate: fade ? { opacity: 1, y: 0 } : { y: 0 },
    transition: { duration: 0.95, ease: EASE, delay: 0.08 + i * 0.11 },
  });

  const latest = EXPERIENCE[0];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] scroll-mt-24 items-center pb-28 pt-28 md:pb-20 md:pt-32"
    >
      <Wrap>
        <motion.div {...rise(0)} className="relative z-10">
          <span className="chip chip-hero">
            <i className="pulse inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Open to frontend roles
          </span>
        </motion.div>

        <motion.div {...rise(1)} ref={stageRef} className="mt-7">
          <h1 className="hero-title">
            Godwin
            <br />
            Ashiekaa
          </h1>
        </motion.div>

        <motion.p {...rise(2)} className="t-2 relative z-10 mt-8 max-w-xl text-lg leading-8 sm:text-xl sm:leading-9">
          Frontend engineer in Kano, Nigeria. I build React and Next.js products in
          TypeScript, from the interface down to the database.
        </motion.p>

        <motion.div {...rise(3, false)} className="relative z-10 mt-9 flex flex-wrap gap-3">
          <Btn
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("projects");
            }}
          >
            View projects
          </Btn>
          <Btn href={RESUME_HREF} download variant="glass" refract>
            <DownloadIcon />
            Download résumé
          </Btn>
        </motion.div>

        <motion.div {...rise(4, false)} className="relative z-10 mt-14 md:mt-20">
          <Glass
            radius={30}
            refract
            bezel={22}
            depth={0.5}
            blur={4}
            className="lg-card"
            inner="grid divide-y divide-[color:var(--hair)] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {[
              ["Studying", EDUCATION.degree, `${EDUCATION.school}, 2023 to 2027`],
              ["Latest role", latest.role, `${latest.org}, May to Nov 2026`],
              ["Core stack", "React, Next.js, TypeScript", "Node.js, PostgreSQL, MongoDB"],
            ].map(([label, value, sub]) => (
              <div key={label} className="px-6 py-5">
                <p className="t-3 text-sm">{label}</p>
                <p className="mt-1 text-[1.05rem] font-medium tracking-tight">{value}</p>
                <p className="t-2 mt-0.5 text-sm">{sub}</p>
              </div>
            ))}
          </Glass>
        </motion.div>
      </Wrap>

      <HeroLens sectionRef={sectionRef} stageRef={stageRef} />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  About, Experience                                                         */
/* -------------------------------------------------------------------------- */

function Row({ label, children }) {
  return (
    <div className="grid gap-1 px-6 py-4 sm:grid-cols-[8.5rem_1fr] sm:gap-6">
      <p className="t-3 text-sm sm:pt-0.5">{label}</p>
      <div className="font-medium">{children}</div>
    </div>
  );
}

function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <Reveal className="lg:col-span-7">
          <p className="text-[1.65rem] font-medium leading-[1.25] tracking-[-0.03em] sm:text-4xl sm:leading-[1.2]">
            I am a fourth-year Information Technology student at Bayero University
            Kano. I build interfaces for clients and for products of my own, and I
            have led product development at an early-stage data company.
          </p>
          <p className="t-2 mt-8 max-w-xl text-lg leading-8">
            My daily stack is React, Next.js, TypeScript, and TailwindCSS, with
            Node.js, PostgreSQL, and MongoDB behind it when a project needs its own
            API. I care about responsive layouts, clear loading, empty, and error
            states, and code that is easy to extend.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5">
          <Group>
            <Row label="Based in">Kano, Nigeria</Row>
            <Row label="Studying">
              {EDUCATION.degree}
              <span className="t-2 block text-sm font-normal">
                {EDUCATION.school}, {EDUCATION.period}
              </span>
            </Row>
            <Row label="Focus">Frontend, expanding into full-stack systems and AI</Row>
            <div className="px-6 py-5">
              <p className="t-3 mb-3 text-sm">Coursework</p>
              <Tags tags={EDUCATION.coursework} />
            </div>
          </Group>
        </Reveal>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      blurb="Product leadership and industrial training, with independent engineering work throughout."
    >
      <Reveal>
        <Group>
          {EXPERIENCE.map((job) => (
            <article key={job.role} className="grid gap-x-10 gap-y-4 px-6 py-8 md:grid-cols-[13rem_1fr] md:px-9">
              <div>
                <p className="font-medium">{job.period}</p>
                <p className="t-3 mt-1 text-sm">{job.place}</p>
              </div>
              <div>
                <h3 className="h3 text-2xl">{job.role}</h3>
                <p className="t-accent mt-1 font-medium">{job.org}</p>
                <Bullets items={job.points} className="mt-5" />
              </div>
            </article>
          ))}
        </Group>
      </Reveal>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Projects                                                                  */
/* -------------------------------------------------------------------------- */

function ProbeVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full p-4 text-[10px] text-slate-300 sm:p-5"
      style={{ background: "linear-gradient(135deg, #020617, #0f172a 50%, #1e1b4b)" }}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium tracking-wide text-slate-200">Forensic Probe</span>
        <span className="flex items-center gap-1.5 rounded-full bg-rose-500/15 px-2.5 py-1 text-rose-300">
          <i className="pulse inline-block h-1.5 w-1.5 rounded-full bg-rose-400" />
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
        <path d="M0 90 C30 80 50 95 80 70 S130 60 160 66 S210 30 240 44 S295 52 320 20 V120 H0Z" fill="url(#ga-probe-fill)" />
        <path d="M0 90 C30 80 50 95 80 70 S130 60 160 66 S210 30 240 44 S295 52 320 20" fill="none" stroke="#60a5fa" strokeWidth="2" />
        <circle cx="240" cy="44" r="4.5" fill="#fb7185" />
        <circle cx="240" cy="44" r="10" fill="none" stroke="#fb7185" strokeOpacity="0.5" />
      </svg>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[72, 48, 88].map((w, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
            <div className="h-1.5 w-8 rounded-full bg-white/20" />
            <div className="mt-2.5 h-1.5 rounded-full bg-white/10">
              <div className={cn("h-full rounded-full", i === 2 ? "bg-rose-400" : "bg-sky-400")} style={{ width: `${w}%` }} />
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
      className="relative h-full w-full p-4 text-[10px] text-white sm:p-5"
      style={{ background: "linear-gradient(135deg, #2563eb, #4f46e5 50%, #6d28d9)" }}
    >
      <div className="flex items-center justify-between">
        <span className="font-medium tracking-wide">Cedar PPSIS</span>
        <span className="rounded-full bg-white/20 px-2.5 py-1">Proprietor view</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {tiles.map((t, i) => (
          <div key={t} className="rounded-xl border border-white/20 bg-white/15 p-2.5">
            <div className="text-white/85">{t}</div>
            <div className="mt-2 h-1.5 rounded-full bg-white/20">
              <div className="h-full rounded-full bg-white" style={{ width: `${widths[i]}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center justify-between rounded-xl border border-white/15 bg-white/10 px-3 py-2">
            <div className="h-1.5 w-20 rounded-full bg-white/50" />
            <div className="h-1.5 w-10 rounded-full bg-emerald-300" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Visual({ project }) {
  return (
    <div className="media aspect-[16/10] w-full overflow-hidden rounded-[24px]">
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

function ProjectCard({ project, wide = false, className = "" }) {
  return (
    <Reveal className={cn("h-full", className)}>
      {/* Outer radius 36 minus 12 padding gives the media a concentric 24 radius. */}
      <Glass
        radius={36}
        spot
        className="lg-card lg-lift h-full"
        inner={cn("flex h-full gap-5 p-3", wide ? "flex-col lg:flex-row lg:items-stretch" : "flex-col")}
      >
        <div className={cn(wide && "lg:w-[54%] lg:flex-none")}>
          <Visual project={project} />
        </div>

        <div className="flex flex-1 flex-col px-3 pb-3 pt-1 md:px-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className={cn("pill", `pill-${project.badge.tone}`)}>{project.badge.label}</span>
            <span className="t-3 text-sm">{project.note}</span>
          </div>
          <h3 className="h3 mt-4 text-[1.65rem] leading-[1.1] md:text-[1.85rem]">{project.title}</h3>
          <p className="t-2 mt-3 leading-7">{project.summary}</p>
          {project.highlights.length > 0 && (
            <Bullets items={project.highlights} className="mt-5 text-[0.95rem]" />
          )}
          <div className="mt-auto pt-6">
            <Tags tags={project.tags} />
            {project.links.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {project.links.map((l, i) => (
                  <LinkBtn key={l.href} href={l.href} variant={i === 0 ? "solid" : "soft"}>
                    {l.label}
                  </LinkBtn>
                ))}
              </div>
            )}
          </div>
        </div>
      </Glass>
    </Reveal>
  );
}

function Projects() {
  const [checkit, probe, cedar, agency, lamisking] = PROJECTS;
  return (
    <Section
      id="projects"
      title="Selected work"
      blurb="Five projects: client builds, a product in design, and the engineering habits I bring to all of them."
    >
      <div className="grid gap-5 lg:grid-cols-12">
        <ProjectCard project={checkit} className="lg:col-span-7" />
        <ProjectCard project={probe} className="lg:col-span-5" />
        <ProjectCard project={cedar} className="lg:col-span-5" />
        <ProjectCard project={agency} className="lg:col-span-7" />
        <ProjectCard project={lamisking} wide className="lg:col-span-12" />
      </div>
    </Section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Skills, Contact, Footer                                                   */
/* -------------------------------------------------------------------------- */

function Skills() {
  return (
    <Section id="skills" title="Skills" blurb="The tools I use to design, build, test, and ship.">
      <Reveal>
        <Group>
          {SKILLS.map((g) => (
            <div key={g.title} className="grid gap-4 px-6 py-6 md:grid-cols-[13rem_1fr] md:gap-10 md:px-9">
              <h3 className="h3 text-lg">{g.title}</h3>
              <Tags tags={g.items} />
            </div>
          ))}
        </Group>
      </Reveal>
    </Section>
  );
}

function ContactRow({ label, value, href, external = true }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center justify-between gap-4 px-6 py-4 transition-colors duration-300 hover:bg-[color:var(--hover)]"
    >
      <span className="min-w-0">
        <span className="t-3 block text-sm">{label}</span>
        <span className="block truncate font-medium">{value}</span>
      </span>
      <span className="t-3 flex-none transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <ArrowUpRight />
      </span>
    </a>
  );
}

function Contact() {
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
      blurb="Hiring for a frontend role, or have a product to build? Send a message and I will reply by email."
    >
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <Group>
            <ContactRow label="Email" value={EMAIL} href={`mailto:${EMAIL}`} external={false} />
            <ContactRow label="GitHub" value="github.com/Godwinash" href={GITHUB} />
            <ContactRow label="LinkedIn" value="Godwin Ashiekaa" href={LINKEDIN} />
            <div className="px-6 py-5">
              <Btn href={RESUME_HREF} download variant="soft" className="w-full">
                <DownloadIcon />
                Download résumé
              </Btn>
            </div>
          </Group>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <Glass radius={36} className="lg-card" inner="block p-6 md:p-9">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  Name
                  <input name="name" type="text" required autoComplete="name" placeholder="Your name" className="field" />
                </label>
                <label className="block text-sm font-medium">
                  Email
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="field" />
                </label>
              </div>
              <label className="block text-sm font-medium">
                Message
                <textarea name="message" required rows={6} placeholder="Tell me about the role or project" className="field resize-y" />
              </label>
              <div className="flex flex-wrap items-center gap-4">
                <Btn type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send message"}
                </Btn>
                <p role="status" aria-live="polite" className="text-sm">
                  {status === "success" && (
                    <span className="msg-ok">Message sent. I will get back to you soon.</span>
                  )}
                  {status === "error" && (
                    <span className="msg-err">
                      Message not sent. Check your connection and try again, or email me directly.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </Glass>
        </Reveal>
      </div>
    </Section>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="px-5 pb-32 pt-8 sm:px-8 md:pb-14">
      <div className="t-3 mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 text-sm">
        <p>© {new Date().getFullYear()} Godwin Ashiekaa</p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="transition-opacity duration-300 hover:opacity-70"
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
  const [canRefract] = useState(detectRefraction);
  const env = useMemo(() => ({ theme, canRefract }), [theme, canRefract]);
  const ids = useMemo(() => NAV.map((n) => n.id), []);
  const { active, goTo } = useScrollSpy(ids);

  return (
    <EnvCtx.Provider value={env}>
      <style>{GLOBAL_CSS}</style>
      <div
        className="ga-root relative isolate min-h-screen overflow-x-clip antialiased"
        data-theme={theme}
        style={{ fontFamily: FONT_STACK }}
      >
        <Wallpaper />
        <Navbar activeSection={active} onNavigate={goTo} onToggleTheme={toggleTheme} />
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
    </EnvCtx.Provider>
  );
}
