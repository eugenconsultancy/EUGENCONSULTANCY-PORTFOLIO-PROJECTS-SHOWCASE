"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { List, ChevronDown } from "lucide-react";

type Heading = {
  id: string;
  text: string;
  level: number;
};

// Mimics github-slugger used by rehype-slug
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// Extracts headings from markdown, ignoring code fences, and generates unique IDs
function extractHeadings(content: string): Heading[] {
  const lines = content.split("\n");
  const headings: Heading[] = [];
  const usedIds = new Set<string>();
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,3})\s+(.*)/.exec(line);
    if (match) {
      const level = match[1].length;
      const text = match[2]
        .replace(/[*_`~]/g, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .trim();
      let id = slugify(text);
      let counter = 1;
      const originalId = id;
      while (usedIds.has(id)) {
        id = `${originalId}-${counter++}`;
      }
      usedIds.add(id);
      headings.push({ id, text, level });
    }
  }
  return headings;
}

export function TableOfContents({ content }: { content: string }) {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Fixed sections that always appear
  const fixedSections: Heading[] = [
    { id: "overview", text: "Project Overview", level: 2 },
    { id: "tech-stack", text: "Tech Stack", level: 2 },
    { id: "architecture", text: "Architecture", level: 2 },
    { id: "case-study", text: "Case Study", level: 2 },
    { id: "dependencies", text: "Dependencies", level: 2 },
    { id: "results", text: "Results", level: 2 },
    { id: "comments", text: "Comments", level: 2 },
  ];

  useEffect(() => {
    const markdownHeadings = extractHeadings(content);
    // Combine fixed sections first, then any markdown headings not already present
    const combined = [
      ...fixedSections,
      ...markdownHeadings.filter(
        (h) => !fixedSections.some((f) => f.id === h.id)
      ),
    ];
    setHeadings(combined);
  }, [content]);

  // Check mobile
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Observe sections to set active ID
  useEffect(() => {
    if (headings.length === 0) return;
    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[];
    if (elements.length === 0) return;

    observerRef.current?.disconnect();
    observerRef.current = new IntersectionObserver(
      (entries) => {
        let topMostId: string | null = null;
        let minDistance = Infinity;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const rect = entry.target.getBoundingClientRect();
            const distance = Math.abs(rect.top);
            if (distance < minDistance) {
              minDistance = distance;
              topMostId = entry.target.id;
            }
          }
        }
        if (topMostId) setActiveId(topMostId);
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: [0, 1] }
    );
    elements.forEach((el) => observerRef.current?.observe(el));
    return () => observerRef.current?.disconnect();
  }, [headings]);

  // Update active ID when URL hash changes (back/forward)
  const handleHashChange = useCallback(() => {
    const hash = window.location.hash.slice(1);
    if (hash) setActiveId(hash);
  }, []);
  useEffect(() => {
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [handleHashChange]);

  if (headings.length === 0) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.pushState(null, "", `#${id}`);
      setActiveId(id);
      if (isMobile) setIsOpen(false);
    }
  };

  return (
    <nav className="rounded-2xl border border-gray-100 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm shadow-sm">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-full flex items-center justify-between p-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-t-2xl"
        aria-expanded={isOpen}
        aria-label="Toggle table of contents"
      >
        <div className="flex items-center gap-2">
          <List className="w-4 h-4 text-blue-500" />
          <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
            On this page
          </h4>
        </div>
        <ChevronDown
          size={16}
          className={`text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <div className={`${isMobile && !isOpen ? "hidden" : "block"} px-4 pb-4`}>
        <ul className="space-y-0.5 border-l-2 border-gray-100 dark:border-gray-800 pl-3">
          {headings.map((h) => {
            const isActive = activeId === h.id;
            return (
              <li
                key={h.id}
                style={{ paddingLeft: `${(h.level - 2) * 0.75}rem` }}
                className="relative"
              >
                {isActive && (
                  <span className="absolute left-[-0.65rem] top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-blue-500" />
                )}
                <a
                  href={`#${h.id}`}
                  onClick={(e) => handleClick(e, h.id)}
                  className={`block py-1 text-[13px] leading-tight transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded ${
                    isActive
                      ? "text-blue-600 dark:text-blue-400 font-medium"
                      : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                  }`}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
