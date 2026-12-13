import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { FiArrowUpRight, FiGithub, FiPlayCircle, FiSearch, FiX } from "react-icons/fi";
import { archiveCategories, archiveCategoryCounts, archiveProjects, hexToRgba } from "../lib/portfolio";
import { ActionLink, ViewedBadge } from "../ui/ProjectLinks";
import { EASE_OUT_EXPO } from "../ui/Reveal";
import Reveal from "../ui/Reveal";
import SectionHeading, { Serif } from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const ArchiveCard = forwardRef(({ project, isViewed, onOpen }, ref) => {
  return (
    <SpotlightCard
      ref={ref}
      as={motion.article}
      layout
      color={project.color}
      initial={{ opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="group flex h-full flex-col rounded-[24px] border border-white/[0.08] bg-ink-800/70 p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className="flex h-12 min-w-12 items-center justify-center rounded-2xl px-2.5 font-mono text-[13px] font-semibold transition-transform duration-500 group-hover:-rotate-6"
          style={{
            color: project.color,
            background: hexToRgba(project.color, 0.12),
            boxShadow: `inset 0 0 0 1px ${hexToRgba(project.color, 0.25)}`
          }}
        >
          {project.mark}
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">{project.category}</span>
          {isViewed ? <ViewedBadge /> : null}
        </div>
      </div>

      <h3 className="mt-6 font-display text-xl font-semibold tracking-tight text-mist">{project.title}</h3>
      <p className="mt-1 font-serif text-[17px] italic text-white/45">{project.subtitle}</p>
      <p className="line-clamp-3 mt-4 text-sm leading-6 text-white/55">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.tech.map((tech) => (
          <span key={tech} className="chip">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
        <ActionLink
          href={project.demoUrl}
          size="sm"
          icon={project.demoLabel === "Demo Video" ? FiPlayCircle : undefined}
          onClick={onOpen}
        >
          {project.demoLabel}
        </ActionLink>
        <ActionLink href={project.githubUrl} size="sm" icon={FiGithub} onClick={onOpen} variant="ghost">
          GitHub
        </ActionLink>
      </div>
    </SpotlightCard>
  );
});

ArchiveCard.displayName = "ArchiveCard";

const ProjectArchive = ({ isViewed, markViewed }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  // Press "/" anywhere to jump to the search box.
  useEffect(() => {
    const handleKeyDown = (event) => {
      const target = event.target;
      const typing = target instanceof HTMLElement && (target.isContentEditable || /input|textarea|select/i.test(target.tagName));
      if (event.key === "/" && !typing) {
        event.preventDefault();
        inputRef.current?.focus();
        inputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return archiveProjects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      const haystack = [
        project.title,
        project.subtitle,
        project.category,
        project.description,
        project.tech.join(" "),
        project.highlights.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, query]);

  const resetFilters = () => {
    setQuery("");
    setActiveCategory("All");
  };

  return (
    <section id="archive" className="relative isolate py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 hairline" />
        <div className="absolute left-1/2 top-24 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-volt/[0.06] blur-[140px]" />
      </div>

      <div className="shell">
        <SectionHeading
          title={
            <>
              Everything else,
              <br className="hidden sm:block" /> <Serif className="text-volt">in one place</Serif>.
            </>
          }
        />

        <Reveal className="mb-10 flex flex-col gap-5">
          <label className="group relative block w-full">
            <span className="sr-only">Search projects</span>
            <FiSearch
              className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-lg text-white/35 transition-colors group-focus-within:text-volt"
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects, stacks, keywords…"
              className="h-14 w-full rounded-full border border-white/10 bg-white/[0.03] pl-14 pr-28 text-[15px] text-mist outline-none backdrop-blur transition placeholder:text-white/30 focus:border-volt/50 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(198,255,61,0.08)]"
            />
            <span className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-2">
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-mist"
                >
                  <FiX aria-hidden="true" />
                </button>
              ) : null}
              <kbd className="hidden h-7 min-w-7 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-2 font-mono text-xs text-white/45 sm:flex">
                /
              </kbd>
            </span>
          </label>

          <LayoutGroup id="archive-filters">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="Filter by category">
              {archiveCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`relative inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[13px] font-medium transition-colors ${
                      isActive
                        ? "border-transparent text-ink"
                        : "border-white/10 text-white/60 hover:border-white/25 hover:text-mist"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="archive-filter-pill"
                        className="absolute inset-0 rounded-full bg-volt"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                    <span className="relative">{category}</span>
                    <span className={`relative font-mono text-[10px] ${isActive ? "text-ink/60" : "text-white/35"}`}>
                      {archiveCategoryCounts[category]}
                    </span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </Reveal>

        <div className="mb-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
          <span>
            Showing <span className="text-mist">{String(filteredProjects.length).padStart(2, "0")}</span> /{" "}
            {String(archiveProjects.length).padStart(2, "0")}
          </span>
          {activeCategory !== "All" || query ? (
            <button type="button" onClick={resetFilters} className="text-white/50 transition hover:text-volt">
              Reset filters
            </button>
          ) : null}
        </div>

        {filteredProjects.length ? (
          <motion.div layout className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredProjects.map((project) => (
                <ArchiveCard
                  key={project.id}
                  project={project}
                  isViewed={isViewed(project.id)}
                  onOpen={() => markViewed(project.id)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center rounded-[28px] border border-dashed border-white/10 px-6 py-16 text-center"
          >
            <p className="font-serif text-3xl italic text-white/70">Nothing here… yet.</p>
            <p className="mt-3 text-sm text-white/45">
              No projects match <span className="text-mist">“{query}”</span>
              {activeCategory !== "All" ? ` in ${activeCategory}` : ""}.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-white/15 px-4 text-sm text-white/80 transition hover:border-volt/50 hover:text-volt"
            >
              Show everything
              <FiArrowUpRight aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProjectArchive;
