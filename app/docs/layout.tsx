"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Container } from "@/components/ui/container";
import { Navbar } from "@/components/navbar";
import {
  BookOpen,
  Cpu,
  Terminal,
  Settings,
  BarChart3,
  Rocket,
  ChevronRight,
  ExternalLink,
  Gitlab,
  Search,
  Clock,
} from "lucide-react";

const sidebarSections = [
  {
    title: "Reference",
    items: [
      {
        title: "Commands",
        href: "/docs/commands",
        icon: Terminal,
        comingSoon: false,
      },
      {
        title: "Benchmarks",
        href: "/docs/benchmarks",
        icon: BarChart3,
        comingSoon: false,
      },
    ],
  },
  {
    title: "Getting Started",
    items: [
      {
        title: "Introduction",
        href: "/docs/getting-started",
        icon: Rocket,
        comingSoon: true,
      },
    ],
  },
  {
    title: "Core Concepts",
    items: [
      {
        title: "Architecture",
        href: "/docs/architecture",
        icon: Cpu,
        comingSoon: true,
      },
      {
        title: "Configuration",
        href: "/docs/configuration",
        icon: Settings,
        comingSoon: true,
      },
    ],
  },
];

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-[90rem] mx-auto">
        <div className="grid lg:grid-cols-[260px_1fr] xl:grid-cols-[260px_1fr_200px] pt-16">
          {/* ── Left Sidebar ── */}
          <aside className="hidden lg:block sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-white/[0.06] bg-[#09090b]/50">
            <div className="p-5">
              {/* Version badge */}
              <div className="flex items-center gap-2 mb-6 px-2">
                <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center">
                  <BookOpen className="w-3 h-3 text-white/60" />
                </div>
                <span className="text-sm font-semibold text-foreground">
                  Docs
                </span>
                <span className="ml-auto text-[10px] font-mono text-white/30 bg-white/[0.05] px-1.5 py-0.5 rounded">
                  v0.7.2
                </span>
              </div>

              {/* Navigation */}
              <nav className="space-y-6">
                {sidebarSections.map((section) => (
                  <div key={section.title}>
                    <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/30 mb-2 px-2">
                      {section.title}
                    </h4>
                    <ul className="space-y-0.5">
                      {section.items.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className={clsx(
                                "flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-all group",
                                isActive
                                  ? "bg-white/[0.08] text-foreground font-medium"
                                  : "text-[#a1a1aa] hover:text-foreground hover:bg-white/[0.04]"
                              )}
                            >
                              <Icon
                                className={clsx(
                                  "w-3.5 h-3.5 flex-shrink-0",
                                  isActive
                                    ? "text-white"
                                    : "text-white/30 group-hover:text-white/50"
                                )}
                              />
                              {item.title}
                              {item.comingSoon && (
                                <span className="ml-auto text-[9px] font-mono text-yellow-500/70 bg-yellow-500/10 px-1.5 py-0.5 rounded">
                                  Soon
                                </span>
                              )}
                              {isActive && !item.comingSoon && (
                                <ChevronRight className="w-3 h-3 ml-auto text-white/30" />
                              )}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </nav>

              {/* External links */}
              <div className="mt-8 pt-6 border-t border-white/[0.06] space-y-1">
                <a
                  href="https://gitlab.com/Ayush-Vish/dbsync"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm text-[#a1a1aa] hover:text-foreground hover:bg-white/[0.04] transition-all"
                >
                  <Gitlab className="w-3.5 h-3.5 text-white/30" />
                  GitLab
                  <ExternalLink className="w-3 h-3 ml-auto text-white/20" />
                </a>
              </div>
            </div>
          </aside>

          {/* ── Main Content ── */}
          <main className="min-h-[calc(100vh-4rem)] px-8 lg:px-12 xl:px-16 py-10">
            <article className="prose prose-invert max-w-3xl prose-headings:text-white prose-p:text-[#a1a1aa] prose-a:text-white prose-code:text-[#e4e4e7] prose-pre:bg-[#09090b] prose-pre:border prose-pre:border-white/[0.06] prose-td:text-[#a1a1aa] prose-th:text-white/90">
              {children}
            </article>
          </main>

          {/* ── Right TOC sidebar ── */}
          <aside className="hidden xl:block sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-l border-white/[0.06] py-10 px-5">
            <TableOfContents pathname={pathname} />
          </aside>
        </div>
      </div>
    </div>
  );
}

/* ── Table of Contents per page ── */

const tocMap: Record<string, { title: string; id: string }[]> = {
  "/docs/getting-started": [
    { title: "Overview", id: "overview" },
    { title: "Quick Start", id: "quick-start" },
  ],
  "/docs/architecture": [
    { title: "Overview", id: "overview" },
    { title: "Design Philosophy", id: "design-philosophy" },
    { title: "Key Concepts", id: "key-architectural-concepts" },
  ],
  "/docs/commands": [
    { title: "Overview", id: "overview" },
    { title: "Implemented Commands", id: "implemented-commands" },
    { title: "Pipelining", id: "pipelining" },
    { title: "Coming Soon", id: "coming-soon" },
  ],
  "/docs/configuration": [
    { title: "Overview", id: "overview" },
    { title: "Current Defaults", id: "current-defaults" },
    { title: "Running the Server", id: "running-the-server" },
  ],
  "/docs/benchmarks": [
    { title: "Overview", id: "overview" },
    { title: "Methodology", id: "methodology" },
    { title: "Hardware", id: "test-hardware" },
    { title: "Throughput Results", id: "throughput-results" },
    { title: "Latency Results", id: "latency-results" },
    { title: "Scalability", id: "scalability" },
  ],
};

function TableOfContents({ pathname }: { pathname: string }) {
  const items = tocMap[pathname];
  if (!items) return null;

  return (
    <div>
      <h4 className="text-[11px] font-semibold uppercase tracking-wider text-white/30 mb-3">
        On this page
      </h4>
      <nav>
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-[13px] text-[#a1a1aa]/70 hover:text-foreground transition-colors block py-0.5 leading-snug"
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
