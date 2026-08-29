This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.































































C:\Users\GATARA-BJTU\portfolio-clone\src\styles\globals.css;;
@tailwind base;
@tailwind components;
@tailwind utilities;

/* highlight.js theme (GitHub) */
@import "highlight.js/styles/github.css";


/* Minimal dark mode overrides for links and smooth transitions */
a {
  @apply dark:text-blue-400 transition-colors;
}

/* Smooth background transition */
body {
  @apply transition-colors;
}









C:\Users\GATARA-BJTU\portfolio-clone\src\components\Footer.tsx

import { Mail, ArrowRight, Code2 } from "lucide-react";

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const techStack = ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "AWS"];

const navLinks = {
  Pages: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Our Services", href: "/services" },
  ],
};

const socials = [
  { icon: <GithubIcon />, href: "https://github.com/eugenconsultancy", label: "GitHub" },
  { icon: <LinkedinIcon />, href: "https://linkedin.com/in/eugen-gachie", label: "LinkedIn" },
  { icon: <TwitterIcon />, href: "https://twitter.com/eugenconsultancy", label: "Twitter / X" },
  { icon: <Mail size={16} />, href: "mailto:eugenbku@gmail.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
      {/* Subtle background grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/5 dark:bg-blue-500/10 rounded-full blur-3xl -z-10"
      />

      {/* Availability CTA banner */}
      <div className="border-b border-gray-100 dark:border-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400 mb-0.5">
              Currently Available
            </p>
            <h2 className="text-sm sm:text-lg font-extrabold text-gray-900 dark:text-white tracking-tight">
              Available for Consultancy & Freelance Projects
            </h2>
          </div>
          <a
            href="/contact"
            className="flex-shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-lg shadow-blue-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
          >
            Schedule Consultation
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Main footer body - FIXED: 2 columns on mobile instead of stacked */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand column - spans full width on mobile */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/30 text-xs sm:text-sm tracking-tight">
                EC
              </div>
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-gray-900 dark:text-white uppercase">
                EugenConsultancy
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-4">
              Full‑Stack Developer · Data Analyst · Embedded Systems. Turning complex requirements into revenue‑generating tools.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl border border-gray-200 dark:border-gray-700/80 bg-gray-50 dark:bg-gray-800/60 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950/40 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(navLinks).map(([heading, links]) => (
            <div key={heading}>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
                {heading}
              </p>
              <ul className="space-y-1.5 sm:space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-3">
              Contact
            </p>
            <ul className="space-y-2">
              <li>
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-600 mb-0.5">Email</p>
                <a
                  href="mailto:eugenbku@gmail.com"
                  className="text-xs sm:text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                >
                  eugenbku@gmail.com
                </a>
              </li>
              <li>
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-600 mb-0.5">Phone</p>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">+254 108 038 898</p>
              </li>
              <li>
                <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-600 mb-0.5">Location</p>
                <p className="text-xs sm:text-sm text-gray-700 dark:text-gray-300">Nairobi, Kenya</p>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 dark:bg-green-950/50 border border-green-200 dark:border-green-900 text-green-700 dark:text-green-400 text-[10px] sm:text-xs font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  Available for hire
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Tech stack + copyright strip */}
      <div className="border-t border-gray-100 dark:border-gray-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
            <Code2 size={12} className="text-gray-400 dark:text-gray-600 flex-shrink-0" />
            <span className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-600 mr-1">Built with</span>
            {techStack.map((tech) => (
              <span
                key={tech}
                className="inline-block px-1.5 sm:px-2 py-0.5 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 text-[10px] sm:text-xs font-medium border border-gray-200 dark:border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-600 whitespace-nowrap">
            &copy; {new Date().getFullYear()} EugenConsultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

C:\Users\GATARA-BJTU\portfolio-clone\src\components\HomeClient.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LatestProjectsGrid } from "@/components/LatestProjectsGrid";

// ─── Types ────────────────────────────────────────────────────────────────────
type ProfileData = {
  id: number;
  name: string;
  bio: string;
  picture: string | null;
  status: string | null;
  skills: string | null;
  certifications: string | null;
  availability: string | null;
  website: string | null;
  github: string | null;
  linkedin: string | null;
  twitter: string | null;
  radarJson: string | null;
};

type ProjectCard = {
  id: number;
  title: string;
  slug: string;
  summary: string;
  techStack: string;
  viewCount: number;
  readingTime: number;
  images: { id: number; filename: string; alt: string | null; isMain: boolean }[];
};

type Experience = {
  id: number;
  role: string;
  company: string;
  startDate: string;
  endDate: string | null;
  description: string | null;
};

type Certification = {
  id: number;
  name: string;
  issuer: string;
  year: number | null;
  url: string | null;
};

// ─── Constants ────────────────────────────────────────────────────────────────
const TYPED_PHRASES = [
  "That Scale Businesses.",
  "For Web, Mobile & Cloud.",
  "Built for Long-Term Growth.",
  "Delivered to Production.",
];

const TRUST_BADGES = [
  "15+ Production Systems",
  "500+ Daily Active Users",
  "Core Web Vitals 90+",
  "AWS & Azure Ready",
  "CI/CD Automated",
  "OWASP-Aligned Security",
];

const SERVICES = [
  { icon: "⚡", title: "Web Applications", desc: "Full-stack platforms with Next.js, Django, and FastAPI — built for performance, scale, and long-term maintainability.", gradient: "from-blue-600 to-cyan-500" },
  { icon: "📱", title: "Mobile Applications", desc: "Cross-platform mobile apps with Flutter and React Native, from MVP to production-ready native experiences.", gradient: "from-violet-600 to-purple-500" },
  { icon: "☁️", title: "Cloud & DevOps", desc: "AWS, Docker, Nginx, and GitHub Actions CI/CD pipelines — production-hardened infrastructure and zero-downtime deploys.", gradient: "from-indigo-600 to-violet-600" },
  { icon: "📊", title: "Data Analytics & SPSS", desc: "Statistical analysis, SPSS, Python data pipelines, academic research support, and business intelligence dashboards.", gradient: "from-emerald-600 to-teal-600" },
  { icon: "🔍", title: "Technical SEO", desc: "Core Web Vitals, schema markup, technical audits, Ahrefs analysis, and search engine indexation strategy.", gradient: "from-amber-600 to-orange-500" },
  { icon: "🤖", title: "AI & Automation", desc: "Embed ML models, LLM APIs, and intelligent automation into your existing product stack.", gradient: "from-rose-600 to-pink-600" },
];

const PROCESS_STEPS = [
  { num: "01", color: "#3B82F6", bg: "rgba(59,130,246,0.12)", icon: "🔍", name: "Discovery", desc: "Requirements, stakeholder interviews, constraints mapping." },
  { num: "02", color: "#8B5CF6", bg: "rgba(139,92,246,0.12)", icon: "🏗", name: "System Design", desc: "Architecture blueprints, database schema, API contracts." },
  { num: "03", color: "#EC4899", bg: "rgba(236,72,153,0.12)", icon: "🎨", name: "UI / UX", desc: "Wireframes, component library, accessibility-first prototypes." },
  { num: "04", color: "#10B981", bg: "rgba(16,185,129,0.12)", icon: "⌨️", name: "Development", desc: "Iterative sprints, code reviews, test-driven delivery." },
  { num: "05", color: "#F59E0B", bg: "rgba(245,158,11,0.12)", icon: "🧪", name: "QA & Testing", desc: "Unit, integration, E2E — plus load and security testing." },
  { num: "06", color: "#EF4444", bg: "rgba(239,68,68,0.12)", icon: "🚀", name: "Deployment", desc: "Docker, CI/CD, zero-downtime releases on AWS or Azure." },
  { num: "07", color: "#06B6D4", bg: "rgba(6,182,212,0.12)", icon: "📊", name: "Monitoring", desc: "Uptime alerts, Sentry errors, CloudWatch observability." },
  { num: "08", color: "#84CC16", bg: "rgba(132,204,22,0.12)", icon: "🔄", name: "Maintenance", desc: "Long-term support, documentation, iterative scaling." },
];

const DEPLOYMENT_STEPS = [
  { icon: "🐙", name: "GitHub", detail: "Version control, pull-request workflow, branch protection rules." },
  { icon: "⚙️", name: "GitHub Actions", detail: "Automated CI — lint, test, build, and push on every merge to main." },
  { icon: "🐳", name: "Docker Build", detail: "Multi-stage builds produce a lean, production-optimised image." },
  { icon: "🔀", name: "Nginx Proxy", detail: "SSL termination, HTTP/2, compression, and upstream load-balancing." },
  { icon: "☁️", name: "AWS EC2", detail: "Auto-scaling groups, S3 for assets, CloudWatch for observability." },
  { icon: "📊", name: "Monitoring", detail: "Uptime alerts, error budgets, and Sentry for real-time crash reports." },
];

const STATS = [
  { end: 48, label: "Projects Delivered", suffix: "+" },
  { end: 25, label: "Technologies Mastered", suffix: "" },
  { end: 18, label: "Happy Clients", suffix: "+" },
  { end: 120, label: "Cloud Deployments", suffix: "+" },
];

const WHY_CHOOSE = [
  { label: "End-to-end development", why: "One trusted partner from planning through to production deployment." },
  { label: "Business-first architecture", why: "Software designed around measurable outcomes, not just tech specs." },
  { label: "Security by design", why: "OWASP-aligned implementation and hardened infrastructure from day one." },
  { label: "Performance optimisation", why: "Core Web Vitals 90+, optimised APIs, and tuned database queries." },
  { label: "Long-term support", why: "Maintenance, monitoring, documentation, and iterative scaling." },
  { label: "Transparent communication", why: "Weekly updates, shared dashboards, no black-box engineering." },
];

const SEO_PLATFORMS = [
  "Google Search Console", "Ahrefs", "RankMath", "Google Analytics",
  "Bing Webmaster Tools", "Yandex Webmaster", "PageSpeed Insights",
  "Google Lighthouse", "Schema.org", "Screaming Frog", "Google Tag Manager",
  "Search Atlas", "Core Web Vitals",
];

const DATA_TOOLS = [
  "SPSS", "Pandas", "NumPy", "SciPy",
  "Statsmodels", "scikit-learn", "Matplotlib", "Plotly",
  "Excel", "Power BI",
];

const SEO_CAPABILITIES = [
  "Technical SEO Audits", "Core Web Vitals Optimization", "Google Search Console",
  "Bing & Yandex Webmaster Tools", "XML Sitemap Setup", "Robots.txt Optimization",
  "Canonical URLs", "Schema Markup", "Internal Linking Strategy",
  "Crawl Error Resolution", "Indexing Issues", "Keyword Research",
  "RankMath Configuration", "Ahrefs Analysis", "On-Page SEO",
  "Image SEO", "Structured Data", "Local SEO", "Mobile SEO",
  "Metadata Optimization", "Performance Optimization", "Search Intent Mapping",
];

const DATA_CAPABILITIES = [
  "Descriptive Statistics", "Inferential Statistics", "Correlation Analysis",
  "Regression Analysis", "ANOVA", "Chi-square Tests", "T-tests",
  "Reliability Testing", "Normality Testing", "Survey Analysis",
  "Questionnaire Analysis", "Academic Research", "Thesis Analysis",
  "Dissertation Support", "Business Intelligence",
];

const WP_CAPABILITIES = [
  "Theme Customization", "Plugin Configuration", "Custom Blocks",
  "Gutenberg", "Elementor", "RankMath", "Performance Optimization",
  "Security Hardening", "Backup & Migration", "WooCommerce",
  "Responsive Design", "Page Speed", "Technical Maintenance", "Custom CSS",
];

const ANALYTICS_TOOLS = [
  { icon: "📊", name: "SPSS", tags: ["Regression Analysis", "ANOVA", "Hypothesis Testing"] },
  { icon: "🐍", name: "Python", tags: ["Pandas", "NumPy", "SciPy", "Statsmodels"] },
  { icon: "📈", name: "Visualization", tags: ["Matplotlib", "Plotly", "Power BI", "Excel Dashboards"] },
  { icon: "🤖", name: "Machine Learning", tags: ["scikit-learn", "Classification", "Regression", "Clustering"] },
];

const ENGAGEMENT_MODELS = [
  {
    icon: "🚀",
    title: "Project-Based",
    color: "#3B82F6",
    bg: "rgba(59,130,246,0.08)",
    border: "rgba(59,130,246,0.25)",
    items: ["Fixed scope & deliverables", "Milestone-based billing", "Dedicated project manager", "Full handover + docs"],
  },
  {
    icon: "🔄",
    title: "Retainer",
    color: "#8B5CF6",
    bg: "rgba(139,92,246,0.08)",
    border: "rgba(139,92,246,0.25)",
    items: ["Monthly hours block", "Priority response SLA", "Ongoing maintenance", "Iterative feature delivery"],
  },
  {
    icon: "🤝",
    title: "Consulting",
    color: "#10B981",
    bg: "rgba(16,185,129,0.08)",
    border: "rgba(16,185,129,0.25)",
    items: ["Architecture reviews", "Code audits & tech debt", "Team mentoring", "Strategic roadmapping"],
  },
];

// ─── Utility hooks ────────────────────────────────────────────────────────────
function useCountUp(end: number, duration = 1800, trigger: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, duration, trigger]);
  return count;
}

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Typed text ───────────────────────────────────────────────────────────────
function TypedText({ phrases }: { phrases: string[] }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1800);
      return () => clearTimeout(t);
    }
    const current = phrases[phraseIdx];
    if (!deleting) {
      if (displayText.length < current.length) {
        const t = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 42);
        return () => clearTimeout(t);
      } else { setPaused(true); setDeleting(true); }
    } else {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 22);
        return () => clearTimeout(t);
      } else { setDeleting(false); setPhraseIdx((i) => (i + 1) % phrases.length); }
    }
  }, [displayText, deleting, paused, phraseIdx, phrases]);
  return (
    <span>
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400">
        {displayText}
      </span>
      <span className="animate-pulse text-blue-400">|</span>
    </span>
  );
}

// ─── Floating ecosystem (hero fallback) ───────────────────────────────────────
function FloatingEcosystem() {
  const items = [
    { name: "Next.js", x: 50, y: 8 },
    { name: "Django", x: 8, y: 28 },
    { name: "AWS", x: 78, y: 22 },
    { name: "Docker", x: 12, y: 60 },
    { name: "TypeScript", x: 68, y: 55 },
    { name: "PostgreSQL", x: 30, y: 78 },
    { name: "Redis", x: 78, y: 78 },
    { name: "FastAPI", x: 48, y: 52 },
  ];
  return (
    <div className="relative w-full h-80 md:h-96 select-none">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
        <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-2xl shadow-blue-500/40">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 animate-pulse opacity-40 scale-110" />
          <span className="relative text-white text-xs font-black text-center leading-tight">EUGEN<br />STACK</span>
        </div>
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-dashed border-blue-200/40 dark:border-blue-800/40" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-dashed border-violet-200/30 dark:border-violet-800/30" />
      {items.map((item, i) => (
        <div
          key={item.name}
          className="absolute tech-float"
          style={{ left: `${item.x}%`, top: `${item.y}%`, animationDelay: `${i * 0.4}s`, animationDuration: `${4 + (i % 3)}s` }}
        >
          <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-200 shadow-lg hover:border-blue-400 transition-all duration-300 whitespace-nowrap cursor-default">
            {item.name}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Stat counter ─────────────────────────────────────────────────────────────
function StatCounter({ end, label, suffix, trigger }: { end: number; label: string; suffix: string; trigger: boolean }) {
  const count = useCountUp(end, 1800, trigger);
  return (
    <div className="flex flex-col items-center py-8 px-4">
      <span className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white tabular-nums tracking-tight">
        {count}<span className="text-blue-600">{suffix}</span>
      </span>
      <span className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center font-medium">{label}</span>
    </div>
  );
}

// ─── Latest Projects — Landscape Slide Carousel ───────────────────────────────
function LatestProjectsCarousel({ projects }: { projects: ProjectCard[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = projects.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, 4500);
    return () => clearInterval(id);
  }, [paused, total]);

  if (total === 0) return null;

  const project = projects[current];
  const mainImage = project.images.find((img) => img.isMain) ?? project.images[0];
  const techs = project.techStack.split(",").map((t) => t.trim());

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <SectionLabel>Latest Work</SectionLabel>
            <SectionHeading sub="Our most recently published case studies — click to explore the full story.">
              Latest Case Studies
            </SectionHeading>
          </div>
          <Link href="/projects" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline underline-offset-2 whitespace-nowrap mb-10">
            View all →
          </Link>
        </div>

        <div
          className="relative rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-2xl bg-white dark:bg-gray-900"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ minHeight: 420 }}
        >
          {/* Slide transition wrapper */}
          <div key={project.id} style={{ animation: "fadeUp 0.45s ease both" }} className="flex flex-col md:flex-row h-full">
            {/* Image — landscape left pane */}
            <Link
              href={`/projects/${project.slug}`}
              className="group relative md:w-[55%] flex-shrink-0 bg-gray-100 dark:bg-gray-800 overflow-hidden"
              style={{ minHeight: 300 }}
            >
              {mainImage ? (
                <Image
                  src={mainImage.filename}
                  alt={mainImage.alt ?? project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-violet-100 dark:from-gray-800 dark:to-gray-700">
                  <span className="text-6xl opacity-20">📦</span>
                </div>
              )}
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <span className="text-white text-sm font-semibold px-5 py-2.5 rounded-full border border-white/40 backdrop-blur-sm">
                  View Full Case Study →
                </span>
              </div>
              {/* Slide number badge */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-bold">
                {current + 1} / {total}
              </div>
            </Link>

            {/* Content — right pane */}
            <div className="flex flex-col justify-between p-8 md:p-10 flex-1">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {techs.slice(0, 4).map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold">
                      {t}
                    </span>
                  ))}
                  {techs.length > 4 && (
                    <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 rounded-lg text-xs font-semibold">
                      +{techs.length - 4} more
                    </span>
                  )}
                </div>
                <Link href={`/projects/${project.slug}`} className="group">
                  <h3 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight mb-4">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base line-clamp-4">
                  {project.summary}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-5 mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400 dark:text-gray-500 mb-6">
                  <span>👁 {project.viewCount.toLocaleString()} views</span>
                  <span>⏱ {project.readingTime} min read</span>
                </div>

                {/* Dot navigation */}
                {total > 1 && (
                  <div className="flex items-center gap-2">
                    {projects.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setCurrent(i); setPaused(true); }}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`rounded-full transition-all duration-300 ${i === current
                            ? "w-6 h-2 bg-blue-600"
                            : "w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-blue-400"
                          }`}
                      />
                    ))}
                    <button
                      onClick={() => setCurrent((prev) => (prev - 1 + total) % total)}
                      className="ml-3 w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all text-sm"
                    >
                      ←
                    </button>
                    <button
                      onClick={() => setCurrent((prev) => (prev + 1) % total)}
                      className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all text-sm"
                    >
                      →
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Project carousel (archive / featured) ─────────────────────────────────────
function ProjectCarousel({ projects }: { projects: ProjectCard[] }) {
  const [paused, setPaused] = useState(false);
  const [offset, setOffset] = useState(0);
  const CARD_WIDTH = 360 + 24;
  const items = [...projects, ...projects, ...projects];
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setOffset((prev) => {
        const next = prev + 0.6;
        return next >= CARD_WIDTH * projects.length ? 0 : next;
      });
    }, 16);
    return () => clearInterval(id);
  }, [paused, projects.length, CARD_WIDTH]);

  return (
    <div className="overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex gap-6" style={{ transform: `translateX(-${offset}px)`, willChange: "transform" }}>
        {items.map((project, i) => {
          const mainImage = project.images.find((img) => img.isMain) ?? project.images[0];
          const techs = project.techStack.split(",").map((t) => t.trim());
          return (
            <Link
              key={`${project.id}-${i}`}
              href={`/projects/${project.slug}`}
              className="group flex-shrink-0 w-[360px] rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300"
            >
              <div className="relative h-52 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                {mainImage ? (
                  <Image src={`${mainImage.filename}`} alt={mainImage.alt ?? project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-violet-100 dark:from-gray-800 dark:to-gray-700">
                    <span className="text-5xl opacity-25">📦</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-sm font-semibold px-4 py-2 rounded-full border border-white/30 backdrop-blur-sm">
                    View Case Study →
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-base">{project.title}</h3>
                <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed">{project.summary}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {techs.slice(0, 3).map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 rounded-lg text-xs font-semibold">{t}</span>
                  ))}
                  {techs.length > 3 && (
                    <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-400 rounded-lg text-xs font-semibold">+{techs.length - 3}</span>
                  )}
                </div>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400">
                  <span>👁 {project.viewCount.toLocaleString()} views</span>
                  <span>⏱ {project.readingTime} min read</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

// ─── Certifications — horizontal slide carousel ───────────────────────────────
function CertificationsSection({ certifications }: { certifications: Certification[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = certifications?.length ?? 0;

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => setCurrent((prev) => (prev + 1) % total), 4000);
    return () => clearInterval(id);
  }, [paused, total]);

  if (!certifications || total === 0) {
    return (
      <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 text-center">
          <SectionLabel>Credentials</SectionLabel>
          <SectionHeading sub="Verified professional certifications will appear here once added.">
            Certifications
          </SectionHeading>
          <p className="text-gray-500 dark:text-gray-400">No certifications yet. Add them via the admin panel.</p>
        </div>
      </section>
    );
  }

  const cert = certifications[current];
  const accent = "#3B82F6";

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <SectionLabel>Credentials</SectionLabel>
            <SectionHeading sub="Verified professional certifications from globally recognised institutions.">
              Certifications
            </SectionHeading>
          </div>
        </div>

        <div
          className="relative rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-xl bg-white dark:bg-gray-900"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ minHeight: 260 }}
        >
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400" />

          <div key={cert.id} style={{ animation: "fadeUp 0.4s ease both" }} className="flex flex-col md:flex-row gap-0 h-full">
            {/* Left panel — icon + badge number */}
            <div className="flex flex-col items-center justify-center md:w-48 bg-gradient-to-br from-blue-50 to-violet-50 dark:from-blue-950/30 dark:to-violet-950/20 p-8 border-b md:border-b-0 md:border-r border-gray-100 dark:border-gray-800 flex-shrink-0">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg mb-3"
                style={{ background: `linear-gradient(135deg, ${accent}33, ${accent}18)`, border: `1px solid ${accent}40` }}
              >
                🏆
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500 font-bold tabular-nums">
                {current + 1} / {total}
              </span>
            </div>

            {/* Right panel — cert details */}
            <div className="flex flex-col justify-between p-8 md:p-10 flex-1">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300 border border-green-300 dark:border-green-800">
                  ✓ Verified
                </span>
                <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white leading-snug mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{cert.issuer}</p>
                {cert.year && (
                  <p className="text-xs text-gray-400 dark:text-gray-500">{cert.year}</p>
                )}
                {cert.url && (
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-sm text-blue-600 dark:text-blue-400 font-semibold hover:underline underline-offset-2"
                  >
                    Verify credential →
                  </a>
                )}
              </div>

              {/* Navigation */}
              {total > 1 && (
                <div className="flex items-center gap-2 mt-6 pt-5 border-t border-gray-100 dark:border-gray-800">
                  {certifications.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setCurrent(i); setPaused(true); }}
                      aria-label={`Go to certification ${i + 1}`}
                      className={`rounded-full transition-all duration-300 ${i === current
                          ? "w-6 h-2 bg-blue-600"
                          : "w-2 h-2 bg-gray-300 dark:bg-gray-600 hover:bg-blue-400"
                        }`}
                    />
                  ))}
                  <button
                    onClick={() => setCurrent((prev) => (prev - 1 + total) % total)}
                    className="ml-3 w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all text-sm"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => setCurrent((prev) => (prev + 1) % total)}
                    className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-all text-sm"
                  >
                    →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Deployment journey ───────────────────────────────────────────────────────
function DeploymentJourney() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-3">
        {DEPLOYMENT_STEPS.map((step, i) => (
          <React.Fragment key={step.name}>
            <button
              onClick={() => setActive(active === i ? null : i)}
              className={`group flex flex-col items-center text-center p-4 rounded-2xl transition-all duration-200 min-w-[100px] ${active === i
                  ? "bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-xl shadow-blue-500/30 scale-105"
                  : "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:border-blue-300 hover:shadow-lg dark:hover:border-blue-700"
                }`}
            >
              <span className="text-2xl mb-1.5">{step.icon}</span>
              <span className="text-xs font-bold leading-tight">{step.name}</span>
            </button>
            {i < DEPLOYMENT_STEPS.length - 1 && (
              <div className="hidden sm:flex items-center text-gray-300 dark:text-gray-700 font-bold">→</div>
            )}
          </React.Fragment>
        ))}
      </div>
      {active !== null && (
        <div className="p-5 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/40" style={{ animation: "fadeUp 0.3s ease" }}>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xl">{DEPLOYMENT_STEPS[active].icon}</span>
            <span className="font-bold text-blue-700 dark:text-blue-300">{DEPLOYMENT_STEPS[active].name}</span>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{DEPLOYMENT_STEPS[active].detail}</p>
        </div>
      )}
    </div>
  );
}

// ─── Section label ────────────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-black tracking-[0.2em] text-blue-600 dark:text-blue-400 uppercase mb-3">
      <span className="w-6 h-px bg-blue-500" />
      {children}
    </p>
  );
}

// ─── Section heading ──────────────────────────────────────────────────────────
function SectionHeading({ children, sub, center }: { children: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">{children}</h2>
      {sub && <p className="mt-3 text-gray-500 dark:text-gray-400 text-base max-w-2xl leading-relaxed">{sub}</p>}
    </div>
  );
}

// ─── Capability chip ──────────────────────────────────────────────────────────
function CapChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
      <span className="text-emerald-500 font-black">✓</span> {children}
    </span>
  );
}

// ─── SEO & Analytics section ──────────────────────────────────────────────────
function SeoAnalyticsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center mb-12">
          <SectionLabel>SEO · Data Analytics · Research</SectionLabel>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight mt-1">
            Search Visibility &amp; Evidence-Driven Decisions
          </h2>
          <p className="mt-3 text-gray-500 dark:text-gray-400 text-base max-w-2xl mx-auto leading-relaxed">
            Helping businesses grow through search visibility, technical optimization, and evidence-based decision making.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[42fr_58fr] gap-6 items-start">
          <div className="space-y-5">
            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, rgba(251,191,36,0.06) 0%, rgba(249,115,22,0.04) 100%)",
                border: "1px solid rgba(251,191,36,0.2)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #F59E0B, #EF4444)", boxShadow: "0 4px 12px rgba(245,158,11,0.3)" }}
                >
                  🔍
                </div>
                <div>
                  <h3 className="font-black text-gray-900 dark:text-white text-base">Technical SEO &amp; Website Optimization</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Organic search · Core Web Vitals · Structured data</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Improve search visibility, website performance, and organic traffic using modern SEO best practices, technical audits, structured data, and search engine optimization strategies aligned with Google&apos;s latest guidelines.
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {SEO_CAPABILITIES.map((cap) => <CapChip key={cap}>{cap}</CapChip>)}
              </div>
            </div>

            <div
              className="rounded-2xl p-6"
              style={{
                background: "linear-gradient(135deg, rgba(59,130,246,0.06) 0%, rgba(99,102,241,0.04) 100%)",
                border: "1px solid rgba(59,130,246,0.2)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "linear-gradient(135deg, #3B82F6, #6366F1)", boxShadow: "0 4px 12px rgba(59,130,246,0.3)" }}
                >
                  🌐
                </div>
                <div>
                  <h3 className="font-black text-gray-900 dark:text-white text-base">WordPress Customization</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Themes · Plugins · WooCommerce · Performance</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                {WP_CAPABILITIES.map((cap) => <CapChip key={cap}>{cap}</CapChip>)}
              </div>
            </div>

            <div
              className="rounded-2xl p-5 bg-gray-50 dark:bg-gray-900"
              style={{ border: "1px solid rgba(99,102,241,0.15)" }}
            >
              <p className="text-xs font-black tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 mb-3">Trusted SEO Platforms</p>
              <div className="flex flex-wrap gap-2">
                {SEO_PLATFORMS.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold"
                    style={{
                      background: "rgba(245,158,11,0.12)",
                      border: "1px solid rgba(245,158,11,0.25)",
                      color: "#B45309",
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── Data Analytics column ── */}
          <div className="space-y-5">
            <div className="rounded-2xl p-6 bg-white dark:bg-gray-900" style={{ border: "1px solid rgba(16,185,129,0.25)" }}>
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0 shadow-md"
                  style={{ background: "linear-gradient(135deg, #10B981, #06B6D4)", boxShadow: "0 4px 12px rgba(16,185,129,0.3)" }}
                >
                  📊
                </div>
                <div>
                  <h3 className="font-black text-gray-900 dark:text-white text-base">Turning Raw Data Into Actionable Insights</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">SPSS · Python · Machine Learning · Visualization</p>
                </div>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
                Analyze research data using modern statistical techniques to support evidence-based decision making for academic projects, business intelligence, and market studies.
              </p>

              {/* Analytics tool cards — fixed contrast */}
              <div className="grid grid-cols-2 gap-3">
                {ANALYTICS_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl p-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{tool.icon}</span>
                      <span className="font-black text-gray-900 dark:text-white text-sm">{tool.name}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {tool.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-1.5 py-0.5 rounded text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-gray-100 dark:border-gray-800">
                <p className="text-xs font-black tracking-[0.12em] uppercase text-gray-500 dark:text-gray-400 mb-3">Research Methods</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                  {DATA_CAPABILITIES.map((cap) => <CapChip key={cap}>{cap}</CapChip>)}
                </div>
              </div>
            </div>

            {/* Workflow strips */}
            <div
              className="rounded-2xl p-5 bg-gray-50 dark:bg-gray-900"
              style={{ border: "1px solid rgba(99,102,241,0.15)" }}
            >
              <p className="text-xs font-black tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 mb-4">Research Workflow</p>
              <div className="flex flex-wrap items-center gap-2">
                {["Research Data", "Cleaning", "Exploration", "Statistical Analysis", "Visualization", "Interpretation", "Professional Report"].map((step, i, arr) => (
                  <React.Fragment key={step}>
                    <span
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-800 dark:text-emerald-200"
                      style={{
                        background: `rgba(16,185,129,${0.1 + i * 0.02})`,
                        border: "1px solid rgba(16,185,129,0.25)",
                      }}
                    >
                      {step}
                    </span>
                    {i < arr.length - 1 && <span className="text-gray-400 dark:text-gray-600 font-bold text-xs">→</span>}
                  </React.Fragment>
                ))}
              </div>

              <p className="text-xs font-black tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 mb-4 mt-5">SEO Audit Workflow</p>
              <div className="flex flex-wrap items-center gap-2">
                {["Website Audit", "Technical Analysis", "Keyword Research", "On-page Optimization", "Search Console", "Performance", "Monitoring"].map((step, i, arr) => (
                  <React.Fragment key={step}>
                    <span
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-amber-800 dark:text-amber-200"
                      style={{
                        background: `rgba(245,158,11,${0.1 + i * 0.02})`,
                        border: "1px solid rgba(245,158,11,0.25)",
                      }}
                    >
                      {step}
                    </span>
                    {i < arr.length - 1 && <span className="text-gray-400 dark:text-gray-600 font-bold text-xs">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div
              className="rounded-2xl p-5 bg-gray-50 dark:bg-gray-900"
              style={{ border: "1px solid rgba(99,102,241,0.15)" }}
            >
              <p className="text-xs font-black tracking-[0.15em] uppercase text-gray-500 dark:text-gray-400 mb-3">Research Toolkit</p>
              <div className="flex flex-wrap gap-2">
                {DATA_TOOLS.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300"
                    style={{ border: "1px solid rgba(16,185,129,0.25)" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Process section ──────────────────────────────────────────────────────────
function ProcessSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionLabel>Our process</SectionLabel>
        <SectionHeading sub="A disciplined, eight-step engineering process that delivers on time and on spec.">
          How We Build Software
        </SectionHeading>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.num}
              className="group relative rounded-2xl border bg-white dark:bg-gray-900 p-5 hover:-translate-y-1 hover:shadow-lg transition-all duration-200 overflow-hidden"
              style={{ borderColor: `${step.color}30` }}
            >
              <div
                className="absolute top-2 right-3 text-5xl font-black select-none leading-none"
                style={{ color: step.color, opacity: 0.18 }}
              >
                {step.num}
              </div>
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${step.color}, transparent)` }}
              />
              <div className="relative">
                <span className="text-2xl mb-3 block">{step.icon}</span>
                <span
                  className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-black mb-2"
                  style={{ background: step.bg, color: step.color }}
                >
                  {step.num}
                </span>
                <h3 className="font-black text-gray-900 dark:text-white text-sm mb-1.5">{step.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Availability section — redesigned ───────────────────────────────────────
function AvailabilitySection({ availability }: { availability: string }) {
  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <SectionLabel>Engagement model</SectionLabel>
        <SectionHeading sub="Choose the working arrangement that fits your team and timeline.">
          Availability &amp; Engagement
        </SectionHeading>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-8 items-start">
          {/* Left — engagement model cards */}
          <div className="space-y-4">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.title}
                className="rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                style={{ background: model.bg, border: `1px solid ${model.border}` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-base shadow-sm"
                    style={{ background: model.color, boxShadow: `0 4px 12px ${model.color}44` }}
                  >
                    {model.icon}
                  </div>
                  <h3 className="font-black text-gray-900 dark:text-white text-sm">{model.title}</h3>
                </div>
                <ul className="space-y-1.5">
                  {model.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-gray-700 dark:text-gray-300 font-medium">
                      <span className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: model.color }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right — current availability status + note */}
          <div className="rounded-2xl border border-blue-100 dark:border-blue-900/40 bg-blue-50/50 dark:bg-blue-950/20 p-8 flex flex-col gap-6 h-full">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 mt-1">
                <span className="flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-green-400 opacity-50" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500" />
                </span>
              </div>
              <div>
                <p className="text-xs font-black tracking-[0.15em] uppercase text-green-600 dark:text-green-400 mb-1">
                  Currently Available
                </p>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed text-sm">
                  {availability}
                </p>
              </div>
            </div>

            <div className="border-t border-blue-100 dark:border-blue-900/40 pt-6 grid grid-cols-2 gap-4">
              {[
                { label: "Response time", value: "< 24 hours" },
                { label: "Time zone", value: "UTC +3 (EAT)" },
                { label: "Meeting format", value: "Video / Async" },
                { label: "Start date", value: "Immediate" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-gray-400 dark:text-gray-500 font-semibold mb-0.5">{label}</p>
                  <p className="text-sm font-black text-gray-900 dark:text-white">{value}</p>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-sm font-bold transition-all shadow-lg shadow-blue-500/20 hover:-translate-y-0.5"
            >
              Book a Consultation →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
interface HomeClientProps {
  profile: ProfileData;
  latestProjects: ProjectCard[];
  featuredProjects: ProjectCard[];
  experiences: Experience[];
  certifications: Certification[];
}

export function HomeClient({
  profile,
  latestProjects,
  featuredProjects,
  experiences,
  certifications,
}: HomeClientProps) {
  const statsSection = useInView(0.3);
  const showHireBanner = profile.status?.toLowerCase().includes("hire");

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes techFloat {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes aurora1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%       { transform: translate(60px,-40px) scale(1.15); }
        }
        @keyframes aurora2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%       { transform: translate(-50px,30px) scale(1.1); }
        }
        @keyframes aurora3 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50%       { transform: translate(30px,50px) scale(1.08); }
        }
        .tech-float { animation: techFloat var(--dur, 4s) ease-in-out var(--delay, 0s) infinite; }
        .fade-up    { animation: fadeUp 0.7s ease both; }
      `}</style>

      {showHireBanner && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-center py-2.5 px-4 text-sm font-semibold shadow-lg">
          🚀 Open to new opportunities —{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-blue-100">let&apos;s talk</Link>
        </div>
      )}

      <main className="overflow-x-hidden">

        {/* ── HERO ── */}
        <section className="relative min-h-screen flex items-center overflow-hidden bg-white dark:bg-gray-950">
          <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-400/15 dark:bg-blue-600/10 blur-[120px]" style={{ animation: "aurora1 14s ease-in-out infinite" }} />
            <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-violet-400/15 dark:bg-violet-600/10 blur-[120px]" style={{ animation: "aurora2 18s ease-in-out infinite" }} />
            <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] rounded-full bg-cyan-400/10 dark:bg-cyan-600/8 blur-[100px]" style={{ animation: "aurora3 22s ease-in-out infinite" }} />
            <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.035]" style={{ backgroundImage: "repeating-linear-gradient(0deg,currentColor 0,currentColor 1px,transparent 1px,transparent 56px),repeating-linear-gradient(90deg,currentColor 0,currentColor 1px,transparent 1px,transparent 56px)" }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-28 w-full">
            <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="fade-up">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 mb-6">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-300 tracking-wide">Full-Stack Software Architect · Data Analytics · AI · Cloud</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 dark:text-white leading-[1.02] tracking-tight">
                  Engineering<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500">
                    Modern Software
                  </span><br />
                  <TypedText phrases={TYPED_PHRASES} />
                </h1>
                <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                  We help startups, universities, SMEs and enterprises transform complex business challenges into secure, scalable digital products — from AI-powered platforms to cloud-native applications.
                </p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 mt-8">
                  {TRUST_BADGES.map((badge) => (
                    <div key={badge} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                      <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center">
                        <span className="text-green-600 dark:text-green-400 text-xs font-black">✓</span>
                      </span>
                      <span className="font-medium">{badge}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 mt-10">
                  <Link href="/contact" className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-bold text-sm shadow-xl shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5">
                    Book a Consultation
                  </Link>
                  <Link href="/projects" className="px-7 py-3.5 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 dark:hover:border-blue-600 transition-all duration-200 hover:-translate-y-0.5">
                    View Case Studies →
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2 mt-6">
                  {profile.github && (
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">🔗 GitHub</a>
                  )}
                  {profile.linkedin && (
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">💼 LinkedIn</a>
                  )}
                  {profile.twitter && (
                    <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">🐦 Twitter</a>
                  )}
                  <a href="/rss.xml" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">📡 RSS</a>
                </div>
              </div>

              <div className="relative hidden md:flex flex-col items-center">
                {profile.picture ? (
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl" />
                    <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-3xl overflow-hidden ring-1 ring-gray-200 dark:ring-gray-700 shadow-2xl">
                      <Image src={profile.picture} alt={profile.name} fill className="object-cover" priority sizes="320px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    {[
                      { tech: "Next.js", pos: "-top-4 -left-14" },
                      { tech: "Django", pos: "-top-4 -right-14" },
                      { tech: "AWS", pos: "top-1/3 -left-16" },
                      { tech: "Docker", pos: "top-1/3 -right-16" },
                      { tech: "AI / ML", pos: "-bottom-4 -left-10" },
                      { tech: "PostgreSQL", pos: "-bottom-4 -right-12" },
                    ].map(({ tech, pos }, i) => (
                      <div
                        key={tech}
                        className={`absolute ${pos} px-3 py-1.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-xs font-bold text-gray-700 dark:text-gray-200 shadow-lg tech-float`}
                        style={{ "--dur": `${4 + i * 0.5}s`, "--delay": `${i * 0.3}s` } as React.CSSProperties}
                      >
                        {tech}
                      </div>
                    ))}
                    <span className="absolute bottom-3 right-3 flex h-5 w-5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                      <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-white dark:border-gray-900" />
                    </span>
                  </div>
                ) : (
                  <FloatingEcosystem />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── STATISTICS STRIP ── */}
        <section className="border-y border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-950/50">
          <div className="max-w-5xl mx-auto px-6">
            <div ref={statsSection.ref} className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100 dark:divide-gray-800">
              {STATS.map((s) => (
                <StatCounter key={s.label} end={s.end} label={s.label} suffix={s.suffix} trigger={statsSection.inView} />
              ))}
            </div>
          </div>
        </section>

        {/* ── LATEST CASE STUDIES — landscape slide carousel ── */}
        {latestProjects.length > 0 && (
          <LatestProjectsCarousel projects={latestProjects} />
        )}

        {/* ── PROFESSIONAL IDENTITY ── */}
        <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>Who we are</SectionLabel>
            <SectionHeading sub="A multidisciplinary team combining engineering rigour with business strategy.">
              Professional Identity
            </SectionHeading>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl border border-blue-100 dark:border-blue-900/50 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-gray-900 p-8 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-xl mb-5 shadow-lg shadow-blue-500/30">👤</div>
                <h3 className="font-black text-gray-900 dark:text-white mb-4 text-lg">What We Are</h3>
                <ul className="space-y-2.5">
                  {["Full-Stack Engineer", "Cloud Architect", "Data & ML Practitioner", "Technical SEO Strategist", "Technical Consultant"].map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300 font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-violet-100 dark:border-violet-900/50 bg-gradient-to-br from-violet-50 to-white dark:from-violet-950/20 dark:to-gray-900 p-8 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-violet-600 flex items-center justify-center text-xl mb-5 shadow-lg shadow-violet-500/30">⚡</div>
                <h3 className="font-black text-gray-900 dark:text-white mb-4 text-lg">What We Specialise In</h3>
                <ul className="space-y-2.5">
                  {["Web & Mobile Development", "Cloud Deployment & DevOps", "AI & ML Integration", "Real-Time Systems", "System Design & Architecture", "Technical SEO & Analytics"].map((t) => (
                    <li key={t} className="flex items-center gap-2.5 text-sm text-gray-700 dark:text-gray-300 font-medium">
                      <span className="text-green-500 font-black text-base">✓</span>{t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-emerald-100 dark:border-emerald-900/50 bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/20 dark:to-gray-900 p-8 hover:-translate-y-1.5 hover:shadow-xl transition-all duration-200">
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-xl mb-5 shadow-lg shadow-emerald-500/30">🏭</div>
                <h3 className="font-black text-gray-900 dark:text-white mb-4 text-lg">Solutions We Deliver</h3>
                <div className="flex flex-wrap gap-2">
                  {["School Management", "Hospital Systems", "POS & ERP", "Marketplaces", "CRM", "AI Platforms", "Dashboards", "Billing", "Chat Apps", "Analytics"].map((ind) => (
                    <span key={ind} className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold">{ind}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURED SERVICES ── */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>What we offer</SectionLabel>
            <SectionHeading sub="End-to-end engineering, deployment, and strategy — all under one roof.">
              Featured Services
            </SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SERVICES.map((svc) => (
                <div key={svc.title} className="group relative rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-7 overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition-all duration-200">
                  <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${svc.gradient}`} />
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center text-2xl mb-5 shadow-lg transition-transform duration-200 group-hover:scale-110`}>
                    {svc.icon}
                  </div>
                  <h3 className="font-black text-gray-900 dark:text-white mb-2.5 text-base">{svc.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{svc.desc}</p>
                  <Link href="/contact" className="inline-flex items-center gap-1 mt-5 text-xs font-bold text-blue-600 dark:text-blue-400 hover:gap-2 transition-all duration-200">
                    Get started →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SEO & DATA ANALYTICS ── */}
        <SeoAnalyticsSection />

        {/* ── HOW WE BUILD SOFTWARE ── */}
        <ProcessSection />

        {/* ── FROM CODE TO CLOUD ── */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>How we ship</SectionLabel>
            <SectionHeading sub="Click any step to learn more about our production-grade pipeline.">
              From Code to Cloud
            </SectionHeading>
            <DeploymentJourney />
          </div>
        </section>

        {/* ── PROJECT ARCHIVE (auto-scroll carousel) ── */}
        {featuredProjects.length > 0 && (
          <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 mb-10">
              <div className="flex items-end justify-between">
                <div>
                  <SectionLabel>Project Archive</SectionLabel>
                  <SectionHeading sub="Browse more projects · Hover to pause · Click to explore full case studies.">
                    Explore All Case Studies
                  </SectionHeading>
                </div>
                <Link href="/projects" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline underline-offset-2 whitespace-nowrap mb-10">
                  View all →
                </Link>
              </div>
            </div>
            <ProjectCarousel projects={featuredProjects} />
          </section>
        )}

        {/* ── WHY CHOOSE US ── */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>Our edge</SectionLabel>
            <SectionHeading sub="What makes working with us different from any other engineering team.">
              Why Clients Choose Us
            </SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {WHY_CHOOSE.map((item, i) => (
                <div key={i} className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 hover:-translate-y-1 hover:shadow-lg hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 shadow-md shadow-blue-500/30">
                      <span className="text-white text-xs font-black">✓</span>
                    </div>
                    <h3 className="font-black text-gray-900 dark:text-white text-sm">{item.label}</h3>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed pl-11">{item.why}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS — slide viewer ── */}
        <CertificationsSection certifications={certifications} />

        {/* ── AVAILABILITY & ENGAGEMENT MODEL ── */}
        {profile.availability && (
          <AvailabilitySection availability={profile.availability} />
        )}

        {/* ── FINAL CTA ── */}
        <section className="py-20 bg-gray-50 dark:bg-gray-950/60">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-blue-600 via-violet-700 to-indigo-800" />
              <div aria-hidden className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 1px,transparent 56px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 1px,transparent 56px)" }} />
              <div aria-hidden className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />
              <div aria-hidden className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-violet-400/20 blur-3xl" />
              <div className="relative text-center py-24 px-6 md:px-12">
                <p className="text-xs font-black tracking-[0.25em] text-blue-200 uppercase mb-5">Ready to build?</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight mb-5 leading-tight">
                  Ready to Build Something<br className="hidden md:block" /> That Lasts?
                </h2>
                <p className="text-blue-100 max-w-xl mx-auto mb-10 text-base leading-relaxed">
                  Whether you need a scalable web platform, a cloud deployment strategy, or end-to-end technical consulting — let&apos;s discuss your project.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link href="/contact" className="px-8 py-4 bg-white text-blue-700 rounded-xl font-black text-sm hover:bg-blue-50 transition-all shadow-2xl hover:-translate-y-0.5">
                    Book a Consultation
                  </Link>
                  <Link href="/projects" className="px-8 py-4 border-2 border-white/40 text-white rounded-xl font-black text-sm hover:bg-white/10 hover:border-white/60 transition-all hover:-translate-y-0.5">
                    Browse Projects
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}




C:\Users\GATARA-BJTU\portfolio-clone\src\components\Card.tsx;;
import { ReactNode } from "react";
import clsx from "clsx";

interface CardProps {
  icon?: ReactNode;
  value: string | number;
  title: string;
  description?: string;
  badge?: string;
  featured?: boolean;
  accent?: "blue" | "purple" | "green" | "orange" | "cyan";
}

const accentStyles = {
  blue: {
    ring: "from-blue-500 to-cyan-500",
    icon: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    badge:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-700 dark:bg-blue-900/20 dark:text-blue-300",
  },
  purple: {
    ring: "from-violet-500 to-fuchsia-500",
    icon: "bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    badge:
      "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-700 dark:bg-violet-900/20 dark:text-violet-300",
  },
  green: {
    ring: "from-emerald-500 to-green-500",
    icon: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    badge:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300",
  },
  orange: {
    ring: "from-orange-500 to-amber-500",
    icon: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    badge:
      "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-700 dark:bg-orange-900/20 dark:text-orange-300",
  },
  cyan: {
    ring: "from-cyan-500 to-sky-500",
    icon: "bg-cyan-100 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400",
    badge:
      "border-cyan-200 bg-cyan-50 text-cyan-700 dark:border-cyan-700 dark:bg-cyan-900/20 dark:text-cyan-300",
  },
};

export default function Card({
  icon,
  value,
  title,
  description,
  badge,
  featured = false,
  accent = "blue",
}: CardProps) {
  const colors = accentStyles[accent];

  return (
    <div
      className={clsx(
        "group relative overflow-hidden rounded-3xl border bg-white dark:bg-gray-900",
        "border-gray-200 dark:border-gray-800",
        "transition-all duration-500",
        "hover:-translate-y-2 hover:shadow-2xl",
        "flex flex-col",
        featured && "scale-[1.02]"
      )}
    >
      {/* Gradient Border */}
      <div
        className={clsx(
          "absolute inset-x-0 top-0 h-1 bg-gradient-to-r",
          colors.ring
        )}
      />

      {/* Background Glow */}
      <div
        className={clsx(
          "absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-20 bg-gradient-to-br",
          colors.ring
        )}
      />

      <div className="relative p-7 flex flex-col flex-1">
        {/* Top */}
        <div className="flex items-start justify-between">
          {/* Icon */}
          {icon && (
            <div
              className={clsx(
                "flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110",
                colors.icon
              )}
            >
              {icon}
            </div>
          )}

          {/* Badge */}
          {badge && (
            <span
              className={clsx(
                "rounded-full border px-3 py-1 text-xs font-semibold whitespace-nowrap flex-shrink-0",
                colors.badge
              )}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Value */}
        <div className="mt-6 flex-1">
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white break-words">
            {value}
          </h2>

          <h3 className="mt-2 text-lg font-semibold text-gray-800 dark:text-gray-100 break-words">
            {title}
          </h3>

          {description && (
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400 break-words hyphens-auto overflow-hidden line-clamp-6">
              {description}
            </p>
          )}
        </div>

        {/* Bottom Accent */}
        <div
          className={clsx(
            "mt-6 h-1 w-14 rounded-full transition-all duration-500 group-hover:w-24 bg-gradient-to-r",
            colors.ring
          )}
        />
      </div>
    </div>
  );
}


C:\Users\GATARA-BJTU\portfolio-clone\src\app\layout.tsx;
import "@/styles/globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "react-hot-toast";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Developer Portfolio",
  description: "Showcase of my work — full-stack developer crafting elegant, performant web experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-all duration-500 antialiased"
        style={{ fontFamily: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}
        suppressHydrationWarning
      >
        <Providers>
          <ThemeProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{
                duration: 3500,
                style: {
                  background: "rgba(255,255,255,0.9)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(0,0,0,0.05)",
                  borderRadius: "16px",
                  boxShadow: "0 10px 25px -5px rgba(0,0,0,0.1)",
                  fontSize: "0.875rem",
                  padding: "12px 16px",
                  color: "#1e293b",
                },
              }}
            />
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}



C:\Users\GATARA-BJTU\portfolio-clone\src\app\globals.css;;;
@tailwind base;
@tailwind components;
@tailwind utilities;

/* highlight.js theme */
@import "highlight.js/styles/github-dark.css";

/* ─── Design Tokens ─────────────────────────────────────────────────────────── */
:root {
  --bg:            #ffffff;
  --bg-subtle:     #f8fafc;
  --bg-muted:      #f1f5f9;
  --surface:       #ffffff;
  --surface-raised:#f8fafc;
  --border:        #e2e8f0;
  --border-subtle: #f1f5f9;

  --text-primary:  #0f172a;
  --text-secondary:#475569;
  --text-muted:    #94a3b8;

  --accent:        #6366f1;
  --accent-hover:  #4f46e5;
  --accent-subtle: #eef2ff;
  --accent-glow:   rgba(99, 102, 241, 0.15);

  --success:       #10b981;
  --success-subtle:#ecfdf5;

  --radius-sm:     6px;
  --radius:        10px;
  --radius-lg:     16px;
  --radius-xl:     24px;
  --radius-full:   9999px;

  --shadow-sm:     0 1px 3px rgba(15,23,42,0.06), 0 1px 2px rgba(15,23,42,0.04);
  --shadow:        0 4px 6px -1px rgba(15,23,42,0.08), 0 2px 4px -2px rgba(15,23,42,0.04);
  --shadow-md:     0 10px 15px -3px rgba(15,23,42,0.08), 0 4px 6px -4px rgba(15,23,42,0.04);
  --shadow-lg:     0 20px 25px -5px rgba(15,23,42,0.10), 0 8px 10px -6px rgba(15,23,42,0.04);
  --shadow-glow:   0 0 0 3px var(--accent-glow);

  --toast-bg:      #0f172a;
  --toast-color:   #f8fafc;
}

.dark {
  --bg:            #0a0f1e;
  --bg-subtle:     #0f172a;
  --bg-muted:      #1e293b;
  --surface:       #0f172a;
  --surface-raised:#1e293b;
  --border:        #1e293b;
  --border-subtle: #0f172a;

  --text-primary:  #f1f5f9;
  --text-secondary:#94a3b8;
  --text-muted:    #475569;

  --accent:        #818cf8;
  --accent-hover:  #6366f1;
  --accent-subtle: rgba(99,102,241,0.12);
  --accent-glow:   rgba(129,140,248,0.2);

  --success:       #34d399;
  --success-subtle:#064e3b;

  --shadow-sm:     0 1px 3px rgba(0,0,0,0.3);
  --shadow:        0 4px 6px -1px rgba(0,0,0,0.4);
  --shadow-md:     0 10px 15px -3px rgba(0,0,0,0.4);
  --shadow-lg:     0 20px 25px -5px rgba(0,0,0,0.5);

  --toast-bg:      #1e293b;
  --toast-color:   #f1f5f9;
}

/* ─── Base ───────────────────────────────────────────────────────────────────── */
*, *::before, *::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  background-color: var(--bg);
  color: var(--text-primary);
  transition: background-color 0.2s ease, color 0.2s ease;
  line-height: 1.6;
}

/* ─── Typography ─────────────────────────────────────────────────────────────── */
h1, h2, h3, h4, h5, h6 {
  letter-spacing: -0.025em;
  font-weight: 700;
  line-height: 1.2;
}

/* ─── Links ──────────────────────────────────────────────────────────────────── */
a {
  color: var(--accent);
  text-decoration: none;
  transition: color 0.15s ease, opacity 0.15s ease;
}
a:hover { color: var(--accent-hover); }

/* ─── Focus ──────────────────────────────────────────────────────────────────── */
:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
  border-radius: var(--radius-sm);
}

/* ─── Scrollbar ──────────────────────────────────────────────────────────────── */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: var(--border);
  border-radius: var(--radius-full);
}
::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }

/* ─── Selection ──────────────────────────────────────────────────────────────── */
::selection {
  background: var(--accent-subtle);
  color: var(--accent);
}

/* ─── Utilities ──────────────────────────────────────────────────────────────── */
@layer utilities {
  .text-balance { text-wrap: balance; }

  .glass {
    background: rgba(255,255,255,0.7);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.5);
  }
  .dark .glass {
    background: rgba(15,23,42,0.7);
    border-color: rgba(255,255,255,0.06);
  }

  .gradient-text {
    background: linear-gradient(135deg, var(--accent) 0%, #a78bfa 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .card-hover {
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .card-hover:hover {
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }

  .animate-fade-up {
    animation: fadeUp 0.5s ease both;
  }
}

/* ─── Animations ─────────────────────────────────────────────────────────────── */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50%       { transform: translateY(-8px); }
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 0 0 var(--accent-glow); }
  50%       { box-shadow: 0 0 0 8px transparent; }
}

@keyframes gradient-shift {
  0%   { background-position: 0% 50%; }
  50%  { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

/* ─── Highlight.js overrides for light mode ──────────────────────────────────── */
:not(.dark) .hljs {
  background: var(--bg-muted);
  border-radius: var(--radius);
}

/* ─── Reduced motion ─────────────────────────────────────────────────────────── */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}



C:\Users\GATARA-BJTU\portfolio-clone\src\app\(public)\page.tsx;;
export const dynamic = "force-dynamic";
import { db } from "@/lib/db";
import { HomeClient } from "@/components/HomeClient";

export default async function HomePage() {
  const profile = await db.profile.findFirst();

  const latestProjects = await db.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { createdAt: "desc" },
    include: { images: true }, // include all images, not just main
    take: 6,
  });

  const featuredProjects = await db.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: { viewCount: "desc" },
    include: { images: true }, // same here
    take: 10,
  });

  const experiences = profile
    ? (await db.experience.findMany({ where: { profileId: profile.id }, orderBy: { startDate: "desc" } })).map((exp) => ({
        id: exp.id,
        role: exp.title,
        company: exp.company,
        startDate: exp.startDate,
        endDate: exp.endDate,
        description: exp.description,
      }))
    : [];

  const dbCerts = await db.certification.findMany({
    orderBy: { date: "desc" },
  });

  const certifications = dbCerts.map((c) => ({
    id: c.id,
    name: c.title,
    issuer: c.issuer,
    year: c.date ? parseInt(c.date.substring(0, 4)) : null,
    url: c.verificationUrl,
  }));

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Profile not configured yet.
      </div>
    );
  }

  return (
    <HomeClient
      profile={{
        id: profile.id,
        name: profile.name,
        bio: profile.bio,
        picture: profile.picture,
        status: profile.status,
        skills: profile.skills,
        certifications: profile.certifications,
        availability: profile.availability,
        website: profile.website,
        github: profile.github,
        linkedin: profile.linkedin,
        twitter: profile.twitter,
        radarJson: profile.radarJson,
      }}
      latestProjects={latestProjects.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        techStack: p.techStack,
        viewCount: p.viewCount,
        readingTime: 5,
        images: p.images,
      }))}
      featuredProjects={featuredProjects.map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        summary: p.summary,
        techStack: p.techStack,
        viewCount: p.viewCount,
        readingTime: 5,
        images: p.images,
      }))}
      experiences={experiences}
      certifications={certifications}
    />
  );
}


C:\Users\GATARA-BJTU\portfolio-clone\src\app\(public)\layout.tsx;;
export const dynamic = "force-dynamic";
import { Navbar } from "@/components/Navbar";
import { PageTransition } from "@/components/PageTransition";
import { CommandPalette } from "@/components/CommandPalette";
import { MobileBottomNav } from "@/components/MobileBottomNav";
import { ReadingProgress } from "@/components/ReadingProgress";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Footer } from "@/components/Footer";
import { db } from "@/lib/db";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const projects = await db.project.findMany({
    where: { status: "PUBLISHED" },
    select: { title: true, slug: true, techStack: true },
  });

  const commandItems = projects.map((p) => ({
    label: p.title,
    href: `/projects/${p.slug}`,
    category: p.techStack.split(",")[0]?.trim() || "Project",
  }));
  commandItems.push(
    { label: "Home", href: "/", category: "Page" },
    { label: "Contact", href: "/contact", category: "Page" },
    { label: "Projects", href: "/projects", category: "Page" }
  );

  return (
    <>
      <ReadingProgress />

      <Navbar />

      <CommandPalette items={commandItems} />

      <PageTransition>
        {/* Navbar offset (navbar h-16 = 4rem, so pt-20 = 5rem gives a little breathing room) + safe area for mobile bottom nav */}
        <main className="mx-auto max-w-[1440px] px-6 pt-20 pb-24 lg:px-8 lg:pt-24">
          {children}
        </main>
      </PageTransition>

      {/* Gradient divider */}
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <hr className="h-px border-0 bg-gradient-to-r from-transparent via-gray-200 dark:via-gray-700 to-transparent" />
      </div>

      <Footer />

      <MobileBottomNav />
      <ScrollToTop />
    </>
  );
}
