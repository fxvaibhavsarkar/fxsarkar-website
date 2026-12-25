"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const portfolioLinks = [
  { label: "Home", id: "hero" },
  { label: "Chart", id: "live-chart" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Strategy", id: "strategy" },
  { label: "Analysis", id: "portfolio" },
  { label: "Journal", id: "journal" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isCourse = pathname === "/course";

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = [...portfolioLinks.map((l) => l.id), "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [isHome]);

  const hrefFor = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#070707]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={hrefFor("hero")} aria-label="FXSarKar home" className="shrink-0 py-1" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {portfolioLinks.map((link) => {
            const active = isHome && activeId === link.id;
            return (
              <Link
                key={link.id}
                href={hrefFor(link.id)}
                className={`text-[10px] font-medium uppercase tracking-[0.16em] transition-colors hover:text-[#ebbc4f] ${
                  active ? "text-[#ebbc4f]" : "text-[#cfc8b9]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/course"
            className={`text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-[#ebbc4f] ${
              isCourse ? "text-[#ebbc4f]" : "text-[#e5dfd0]"
            }`}
          >
            Course
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <Link href={hrefFor("contact")} className="btn-gold hidden !px-5 !py-3 !text-[10px] sm:inline-flex">
            Contact <ArrowRight size={13} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-[#f2f2f2] transition-colors hover:border-[#ebbc4f]/60 hover:text-[#ebbc4f] lg:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-white/[0.07] bg-[#0b0a09]/98 lg:hidden">
          <nav className="mx-auto max-w-7xl px-5 pb-7 pt-2 sm:px-8">
            {portfolioLinks.map((link) => (
              <Link
                key={link.id}
                href={hrefFor(link.id)}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-white/[0.07] py-3.5 text-[12px] font-medium uppercase tracking-[0.18em] ${
                  isHome && activeId === link.id ? "text-[#ebbc4f]" : "text-[#e7e2d6]"
                }`}
              >
                {link.label}
                <ArrowRight size={14} className="text-[#ebbc4f]/70" />
              </Link>
            ))}
            <Link
              href="/course"
              onClick={() => setOpen(false)}
              className={`flex items-center justify-between border-b border-white/[0.07] py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] ${
                isCourse ? "text-[#ebbc4f]" : "text-[#f5f2ea]"
              }`}
            >
              Course
              <ArrowRight size={14} className="text-[#ebbc4f]" />
            </Link>
            <Link href={hrefFor("contact")} onClick={() => setOpen(false)} className="btn-gold mt-6 w-full justify-center">
              Connect With Me <ArrowRight size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
