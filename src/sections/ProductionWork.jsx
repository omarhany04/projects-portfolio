import React from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiLock } from "react-icons/fi";
import { productionProjects } from "../data/projectsData";
import { hexToRgba } from "../lib/portfolio";
import { ViewedBadge } from "../ui/ProjectLinks";
import { EASE_OUT_EXPO } from "../ui/Reveal";
import SectionHeading, { Serif } from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const ProductionCard = ({ project, index, isViewed, onOpen }) => (
  <SpotlightCard
    as={motion.article}
    color={project.color}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: EASE_OUT_EXPO }}
    className="group flex h-full w-full flex-col overflow-hidden rounded-[26px] border border-white/[0.08] bg-ink-800/80"
  >
    {/* browser chrome */}
    <div className="flex h-11 items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-4">
      <div className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/10 transition-colors group-hover:bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10 transition-colors delay-75 group-hover:bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10 transition-colors delay-150 group-hover:bg-[#28c840]" />
      </div>
      <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/50">
        <FiLock className="shrink-0 text-[10px]" aria-hidden="true" />
        <span className="truncate">{project.domain}</span>
      </div>
      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-pulse-dot rounded-full bg-emerald-400" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        Live
      </span>
    </div>

    <div className="flex flex-1 flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
          style={{ boxShadow: `0 14px 36px -12px ${hexToRgba(project.color, 0.6)}` }}
        >
          {project.logo ? (
            <img
              src={project.logo}
              alt={`${project.title} logo`}
              loading="lazy"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="font-display text-lg font-bold" style={{ color: project.color }}>
              {project.mark}
            </span>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">{project.sector}</span>
          {isViewed ? <ViewedBadge /> : null}
        </div>
      </div>

      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-mist">{project.title}</h3>
      <p className="mt-3 text-pretty text-sm leading-6 text-white/55">{project.description}</p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.features.map((feature) => (
          <span
            key={feature}
            className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
            style={{
              color: project.color,
              borderColor: hexToRgba(project.color, 0.25),
              background: hexToRgba(project.color, 0.07)
            }}
          >
            {feature}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 pt-7">
        <div className="text-xs leading-5">
          <p className="font-medium text-white/75">Sole developer</p>
          <p className="text-white/35">Private source · Production</p>
        </div>
        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          onClick={onOpen}
          aria-label={`Visit ${project.title}`}
          className="group/visit inline-flex h-11 items-center gap-2 rounded-full bg-mist pl-4 pr-1.5 text-[13px] font-semibold text-ink transition-colors hover:bg-volt"
        >
          Visit
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-mist transition-transform duration-500 group-hover/visit:rotate-45">
            <FiArrowUpRight aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  </SpotlightCard>
);

const ProductionWork = ({ isViewed, markViewed }) => (
  <section id="production" className="relative isolate overflow-hidden py-24 sm:py-32">
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 hairline" />
      <div className="absolute left-1/2 top-24 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-iris/[0.12] blur-[140px]" />
    </div>

    <div className="shell">
      <SectionHeading
        title={
          <>
            Solo-built. <Serif className="text-volt">Live</Serif> in production.
          </>
        }
        description="Commercial websites I designed, developed and launched end to end as the sole developer. Their repositories are private, but every product is live and ready to explore."
      />

      {/* Flex-wrap instead of grid so a short last row sits centred. */}
      <div className="flex flex-wrap justify-center gap-4">
        {productionProjects.map((project, index) => (
          <div key={project.id} className="flex w-full md:w-[calc(50%-0.5rem)] xl:w-[calc((100%-2rem)/3)]">
            <ProductionCard
              project={project}
              index={index}
              isViewed={isViewed(project.id)}
              onOpen={() => markViewed(project.id)}
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductionWork;
