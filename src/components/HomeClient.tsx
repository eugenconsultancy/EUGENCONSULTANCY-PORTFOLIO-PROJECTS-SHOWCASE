"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
];

// New core services (landscape cards)
const SERVICES = [
  {
    icon: "⚡",
    title: "Full-Stack Development",
    desc: "Next.js, ASP.NET Core, Spring Boot, Django – production-ready apps.",
    href: "/services",
    gradient: "from-blue-600 to-indigo-600",
  },
  {
    icon: "☁️",
    title: "Cloud & DevOps",
    desc: "AWS, Docker, CI/CD, Kubernetes – zero-downtime deployments.",
    href: "/services",
    gradient: "from-violet-600 to-purple-600",
  },
  {
    icon: "🔒",
    title: "Cybersecurity & Pen Testing",
    desc: "Vulnerability assessments, OWASP, secure code reviews.",
    href: "/services",
    gradient: "from-emerald-600 to-teal-600",
  },
  {
    icon: "🕸️",
    title: "Web Scraping & Automation",
    desc: "Selenium, Puppeteer, custom bots for data extraction and task automation.",
    href: "/services",
    gradient: "from-amber-600 to-orange-500",
  },
  {
    icon: "🧠",
    title: "Data & AI",
    desc: "SPSS, Python ML, analytics dashboards, LLM integration.",
    href: "/services",
    gradient: "from-rose-600 to-pink-600",
  },
  {
    icon: "🧊",
    title: "3D & Interactive",
    desc: "Blender models, Three.js, WebGL experiences.",
    href: "/services",
    gradient: "from-cyan-600 to-sky-600",
  },
];

const TRUST_SIGNALS = [
  "15+ Production Systems",
  "500+ Daily Active Users",
  "Core Web Vitals 90+",
  "AWS & Azure Ready",
  "CI/CD Automated",
  "OWASP-Aligned Security",
];

const KEY_SKILLS = [
  "Next.js", "ASP.NET Core", "Spring Boot", "Django", "FastAPI",
  "TypeScript", "Python", "C#", "Java", "PostgreSQL", "Redis",
  "AWS", "Docker", "Kubernetes", "CI/CD", "Nginx",
  "Cybersecurity", "Penetration Testing", "OWASP", "Security Audits",
  "Selenium", "Puppeteer", "Web Scraping", "Automation",
  "SPSS", "Pandas", "NumPy", "scikit-learn", "Machine Learning",
  "Blender", "Three.js", "WebGL", "3D Modeling",
  "SEO", "Core Web Vitals", "Google Analytics", "Ahrefs",
];

// ─── Typed Text ───────────────────────────────────────────────────────────────
function TypedText({ phrases }: { phrases: string[] }) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => setPaused(false), 1600);
      return () => clearTimeout(t);
    }
    const current = phrases[phraseIdx];
    if (!deleting) {
      if (displayText.length < current.length) {
        const t = setTimeout(() => setDisplayText(current.slice(0, displayText.length + 1)), 40);
        return () => clearTimeout(t);
      } else {
        setPaused(true);
        setDeleting(true);
      }
    } else {
      if (displayText.length > 0) {
        const t = setTimeout(() => setDisplayText(displayText.slice(0, -1)), 20);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setPhraseIdx((i) => (i + 1) % phrases.length);
      }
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

// ─── Latest Projects Carousel (simplified, landscape) ─────────────────────────
function LatestProjectsCarousel({ projects }: { projects: ProjectCard[] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = projects.length;

  useEffect(() => {
    if (paused || total <= 1) return;
    const id = setInterval(() => setCurrent((prev) => (prev + 1) % total), 4500);
    return () => clearInterval(id);
  }, [paused, total]);

  if (total === 0) return null;

  const project = projects[current];
  const mainImage = project.images.find((img) => img.isMain) ?? project.images[0];
  const techs = project.techStack.split(",").map((t) => t.trim());

  return (
    <section className="py-16 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <SectionLabel>Latest Work</SectionLabel>
            <SectionHeading sub="Recently published case studies.">Latest Case Studies</SectionHeading>
          </div>
          <Link href="/projects" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap mb-8">
            View all →
          </Link>
        </div>

        <div
          className="relative rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-xl bg-white dark:bg-gray-900"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div key={project.id} className="flex flex-col md:flex-row h-full">
            <Link
              href={`/projects/${project.slug}`}
              className="group relative md:w-1/2 bg-gray-100 dark:bg-gray-800 overflow-hidden min-h-[260px]"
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
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-bold">
                {current + 1} / {total}
              </div>
            </Link>

            <div className="flex flex-col justify-between p-6 md:p-8 flex-1">
              <div>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {techs.slice(0, 4).map((t) => (
                    <span key={t} className="px-2.5 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-xs font-semibold">
                      {t}
                    </span>
                  ))}
                  {techs.length > 4 && (
                    <span className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 text-gray-500 rounded-lg text-xs font-semibold">
                      +{techs.length - 4} more
                    </span>
                  )}
                </div>
                <Link href={`/projects/${project.slug}`}>
                  <h3 className="text-xl md:text-2xl font-black text-gray-900 dark:text-white hover:text-blue-600 transition-colors mb-3">
                    {project.title}
                  </h3>
                </Link>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>
              <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 text-xs text-gray-400">
                <span>👁 {project.viewCount.toLocaleString()} views</span>
                <span>⏱ {project.readingTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Simple Section Label ─────────────────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 text-xs font-black tracking-[0.2em] text-blue-600 dark:text-blue-400 uppercase mb-3">
      <span className="w-6 h-px bg-blue-500" />
      {children}
    </p>
  );
}

function SectionHeading({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
        {children}
      </h2>
      {sub && <p className="mt-2 text-gray-500 dark:text-gray-400 text-sm max-w-2xl">{sub}</p>}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
interface HomeClientProps {
  profile: ProfileData;
  latestProjects: ProjectCard[];
  featuredProjects: ProjectCard[];
  experiences: any[];
  certifications: Certification[];
}

export function HomeClient({ profile, latestProjects, certifications }: HomeClientProps) {
  const showHireBanner = profile.status?.toLowerCase().includes("hire");

  return (
    <>
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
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
        .fade-up { animation: fadeUp 0.7s ease both; }
      `}</style>

      {showHireBanner && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-gradient-to-r from-blue-600 to-violet-600 text-white text-center py-2.5 px-4 text-sm font-semibold shadow-lg">
          🚀 Open to new opportunities —{" "}
          <Link href="/contact" className="underline underline-offset-2 hover:text-blue-100">let&apos;s talk</Link>
        </div>
      )}

      <main className="overflow-x-hidden">
        {/* ── HERO (compact) ── */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-white dark:bg-gray-950">
          {/* Background circuit grid */}
          <div aria-hidden className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-400/15 dark:bg-blue-600/10 blur-[100px]" style={{ animation: "aurora1 14s ease-in-out infinite" }} />
            <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-violet-400/15 dark:bg-violet-600/10 blur-[100px]" style={{ animation: "aurora2 18s ease-in-out infinite" }} />
            <div className="absolute bottom-1/4 left-1/3 w-[350px] h-[350px] rounded-full bg-cyan-400/10 dark:bg-cyan-600/8 blur-[80px]" style={{ animation: "aurora3 22s ease-in-out infinite" }} />
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" style={{ backgroundImage: "repeating-linear-gradient(0deg, currentColor 0, currentColor 1px, transparent 1px, transparent 48px), repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 48px)" }} />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 sm:px-8 py-16 w-full">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div className="fade-up">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100 dark:border-blue-900/50 mb-5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-300">Full-Stack Software Architect · Security · AI · Cloud</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-[1.05] tracking-tight">
                  Engineering<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500">
                    Modern Software
                  </span><br />
                  <TypedText phrases={TYPED_PHRASES} />
                </h1>
                <p className="mt-4 text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-xl">
                  Full-stack development, cybersecurity, data analytics, web scraping, and 3D experiences — delivered with precision.
                </p>
                <div className="flex flex-wrap gap-3 mt-6">
                  <Link href="/contact" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-bold text-sm shadow-xl shadow-blue-500/30 transition-all hover:-translate-y-0.5">
                    Book a Consultation
                  </Link>
                  <Link href="/projects" className="px-6 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold text-sm hover:border-blue-400 hover:text-blue-600 transition-all hover:-translate-y-0.5">
                    View Case Studies
                  </Link>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {profile.github && (
                    <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">🔗 GitHub</a>
                  )}
                  {profile.linkedin && (
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">💼 LinkedIn</a>
                  )}
                  {profile.twitter && (
                    <a href={profile.twitter} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 text-xs font-semibold text-gray-600 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 transition-all">🐦 Twitter</a>
                  )}
                </div>
              </div>

              <div className="relative hidden md:block">
                {profile.picture ? (
                  <div className="relative">
                    <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 blur-2xl" />
                    <div className="relative w-64 h-64 lg:w-72 lg:h-72 rounded-3xl overflow-hidden ring-1 ring-gray-200 dark:ring-gray-700 shadow-2xl">
                      <Image src={profile.picture} alt={profile.name} fill className="object-cover" priority sizes="288px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    <span className="absolute bottom-3 right-3 flex h-5 w-5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
                      <span className="relative inline-flex rounded-full h-5 w-5 bg-green-500 border-2 border-white dark:border-gray-900" />
                    </span>
                  </div>
                ) : (
                  <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-6xl shadow-2xl">
                    EC
                  </div>
                )}
              </div>
            </div>

            {/* Trust signals */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-10">
              {TRUST_SIGNALS.map((signal) => (
                <div key={signal} className="flex items-center gap-2 text-xs font-medium text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-lg px-3 py-2">
                  <span className="text-green-500">✓</span> {signal}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CORE CAPABILITIES (landscape grid, 2 cols on mobile) ── */}
        <section className="py-12 bg-gray-50 dark:bg-gray-950/60">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>Core Capabilities</SectionLabel>
            <SectionHeading sub="End-to-end expertise across the entire product lifecycle.">
              What I Do
            </SectionHeading>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.title}
                  href={svc.href}
                  className="group relative rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all flex items-start gap-4"
                >
                  <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${svc.gradient}`} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}>
                    {svc.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-black text-gray-900 dark:text-white text-base mb-1">{svc.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{svc.desc}</p>
                  </div>
                  <ArrowRight size={16} className="text-gray-400 group-hover:text-blue-500 transition-colors mt-1 flex-shrink-0" />
                </Link>
              ))}
            </div>
            <div className="mt-4 text-right">
              <Link href="/services" className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
                View all services →
              </Link>
            </div>
          </div>
        </section>

        {/* ── LATEST CASE STUDIES ── */}
        {latestProjects.length > 0 && <LatestProjectsCarousel projects={latestProjects} />}

        {/* ── SKILLS & TECHNOLOGIES (compact chips) ── */}
        <section className="py-12 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <SectionLabel>Expertise</SectionLabel>
            <SectionHeading sub="A broad toolkit spanning modern development, security, data, and 3D.">
              Skills & Technologies
            </SectionHeading>
            <div className="flex flex-wrap gap-2">
              {KEY_SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── CERTIFICATIONS (minimal) ── */}
        {certifications.length > 0 && (
          <section className="py-12 bg-gray-50 dark:bg-gray-950/60">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
              <SectionLabel>Credentials</SectionLabel>
              <SectionHeading sub="Verified professional certifications.">
                Certifications
              </SectionHeading>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <div key={cert.id} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-sm">
                    <span className="text-green-500">✓</span>
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{cert.name}</span>
                    <span className="text-gray-400">·</span>
                    <span className="text-gray-500 dark:text-gray-400">{cert.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ── FINAL CTA (compact) ── */}
        <section className="py-16 bg-white dark:bg-gray-950">
          <div className="max-w-5xl mx-auto px-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-blue-600 via-violet-700 to-indigo-800">
              <div className="relative text-center py-12 px-6 md:px-12">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
                  Ready to Build Something That Lasts?
                </h2>
                <p className="text-blue-100 max-w-md mx-auto mb-6 text-sm md:text-base">
                  Let&apos;s discuss your project — from architecture to deployment.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link href="/contact" className="px-6 py-3 bg-white text-blue-700 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all">
                    Book a Consultation
                  </Link>
                  <Link href="/projects" className="px-6 py-3 border-2 border-white/40 text-white rounded-xl font-bold text-sm hover:bg-white/10 transition-all">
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