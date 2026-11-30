"use client";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/content/types";
import { WorkCard } from "./WorkCard";

const ORDER: ProjectCategory[] = ["Web", "App", "Brand", "Product"];

/** Project grid. The category filter appears only once at least two categories have two or more projects. */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectCategory | "All">("All");
  const counts = ORDER.map((c) => [c, projects.filter((p) => p.categories.includes(c)).length] as const);
  const showFilter = counts.filter(([, n]) => n >= 2).length >= 2;
  const visible = active === "All" ? projects : projects.filter((p) => p.categories.includes(active));

  return (
    <>
      {showFilter && (
        <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-2">
          {(["All", ...counts.filter(([, n]) => n > 0).map(([c]) => c)] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
              className="label min-h-11 rounded-full border border-line px-4 aria-pressed:bg-ink aria-pressed:text-bg"
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid-12 gap-y-20">
        {visible.map((p, i) => (
          <div key={p.slug} className={`col-span-12 md:col-span-6 ${i % 2 ? "md:mt-32" : ""}`}>
            <WorkCard project={p} size="md" />
          </div>
        ))}
      </div>
    </>
  );
}
