"use client";

import { useState } from "react";
import {
  BarChart3,
  BookOpen,
  CandlestickChart,
  ChevronDown,
  Compass,
  GraduationCap,
  Newspaper,
  Target,
} from "lucide-react";
import type { CurriculumModule, FocusIcon } from "@/data/program";

const icons: Record<FocusIcon, typeof BookOpen> = {
  book: BookOpen,
  globe: Newspaper,
  trending: Target,
  chart: CandlestickChart,
  layers: BarChart3,
  crosshair: Compass,
  target: Target,
  shield: Target,
  notebook: BookOpen,
  newspaper: Newspaper,
};

export function CourseCurriculum({ modules }: { modules: CurriculumModule[] }) {
  const [openIds, setOpenIds] = useState<string[]>([modules[0]?.id ?? "01"]);

  const allOpen = openIds.length === modules.length;

  const toggle = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : modules.map((m) => m.id));
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-4">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#9d978a]">
          {openIds.length} of {modules.length} modules expanded
        </p>
        <button
          type="button"
          onClick={toggleAll}
          className="cursor-pointer border border-[#ebbc4f]/30 bg-[#ebbc4f]/[0.06] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#ebbc4f] transition-colors hover:border-[#ebbc4f] hover:bg-[#ebbc4f] hover:text-[#0a0a0a]"
        >
          {allOpen ? "Collapse All" : "Expand All"}
        </button>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-2">
        {modules.map((block) => {
          const isOpen = openIds.includes(block.id);
          const Icon = block.id === "03E" ? GraduationCap : icons[block.icon];
          return (
            <div
              key={block.id}
              className={`border transition-colors duration-300 ${
                isOpen
                  ? "border-[#ebbc4f]/35 bg-[#14110d]"
                  : "border-white/[0.08] bg-[#12100d] hover:border-white/20"
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(block.id)}
                aria-expanded={isOpen}
                aria-controls={`course-module-${block.id}`}
                className="flex w-full cursor-pointer items-start justify-between gap-4 px-5 py-5 text-left sm:px-6"
              >
                <div className="flex min-w-0 items-start gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? "border-[#ebbc4f] bg-[#ebbc4f] text-[#0a0a0a]"
                        : "border-[#ebbc4f]/20 bg-[#ebbc4f]/[0.05] text-[#ebbc4f]"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="font-serif text-lg text-[#ebbc4f]">{block.id}</span>
                      <span className="text-[9px] uppercase tracking-[0.18em] text-[#9d978a]">{block.range}</span>
                      <span className="text-[9px] uppercase tracking-[0.14em] text-[#7f7a71]">
                        · {block.items.length} classes
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-[1.25rem] leading-tight text-[#f2f2f2] sm:text-[1.45rem]">
                      {block.title}
                    </h3>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300 ${
                    isOpen
                      ? "rotate-180 border-[#ebbc4f]/50 text-[#ebbc4f]"
                      : "border-white/10 text-[#9d978a]"
                  }`}
                >
                  <ChevronDown size={15} />
                </span>
              </button>

              <div
                id={`course-module-${block.id}`}
                aria-hidden={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 sm:px-6">
                    <div className="mb-4 h-px bg-white/[0.08]" />
                    <p className="mb-4 text-[0.83rem] leading-6 text-[#a9a397]">{block.desc}</p>
                    <ul className="space-y-2.5">
                      {block.items.map((item, i) => (
                        <li key={item} className="flex items-start gap-3 text-[0.84rem] leading-6 text-[#d3ccbd]">
                          <span className="mt-0.5 w-5 shrink-0 font-mono text-[10px] text-[#ebbc4f]/75">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
