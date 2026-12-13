import React from "react";
import { FiArrowUpRight, FiCheck, FiGithub, FiGlobe, FiPlayCircle } from "react-icons/fi";
import { featuredProjects, hexToRgba, prettyUrl } from "../lib/portfolio";
import { ActionLink, ViewedBadge } from "../ui/ProjectLinks";
import Reveal from "../ui/Reveal";
import SectionHeading, { Serif } from "../ui/SectionHeading";
import SpotlightCard from "../ui/SpotlightCard";

const VISIBLE_TECH = 6;

const pad = (value) => String(value).padStart(2, "0");

const ProjectVisual = ({ project, index, total, onOpen }) => (
  <div
    className="relative h-60 overflow-hidden rounded-[20px] border border-white/[0.06] sm:h-72 lg:h-full lg:min-h-[320px]"
    style={{
      background: `radial-gradient(120% 90% at 18% 8%, ${hexToRgba(project.color, 0.42)}, transparent 55%), radial-gradient(90% 80% at 95% 100%, rgba(123, 97, 255, 0.22), transparent 60%), #0b0b10`
    }}
  >
    <div className="bg-grid mask-radial absolute inset-0 opacity-80" aria-hidden="true" />
    <span
      aria-hidden="true"
      className="text-outline pointer-events-none absolute -bottom-[0.2em] -right-[0.04em] select-none font-display text-[clamp(6rem,11vw,10rem)] font-bold leading-none tracking-tightest"
    >
      {project.mark}
    </span>

    <div className="absolute inset-x-4 top-4 flex items-center justify-between">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-ink/60 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 backdrop-blur">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inset-0 animate-pulse-dot rounded-full bg-emerald-400" />
          <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </span>
        {project.demoLabel === "Demo Video" ? "Demo video" : "Live"}
      </span>
      <span className="font-mono text-[11px] text-white/45">
        {pad(index + 1)} / {pad(total)}
      </span>
    </div>

    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative aspect-square w-[40%] max-w-[180px] animate-float">
        <div
          className="absolute inset-[-12%] rounded-full blur-3xl"
          style={{ background: hexToRgba(project.color, 0.45) }}
          aria-hidden="true"
        />
        <div
          className="relative h-full w-full overflow-hidden rounded-[28%] border border-white/20 bg-white/[0.06] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] backdrop-blur transition-transform duration-700 group-hover/card:rotate-[-4deg] group-hover/card:scale-105"
          style={project.imageBg ? { background: project.imageBg } : undefined}
        >
          <img
            src={project.image}
            alt={`${project.title} logo`}
            loading="lazy"
            draggable="false"
            className={`h-full w-full ${project.imageFit === "contain" ? "object-contain p-[6%]" : "object-cover"}`}
          />
        </div>
      </div>
    </div>

    {project.demoUrl ? (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        onClick={onOpen}
        className="group/url absolute bottom-4 left-4 inline-flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-white/10 bg-ink/70 px-3.5 py-2 font-mono text-[11px] text-white/70 backdrop-blur transition-colors hover:border-volt/50 hover:text-volt"
      >
        <FiGlobe className="shrink-0" aria-hidden="true" />
        <span className="truncate">{prettyUrl(project.demoUrl)}</span>
        <FiArrowUpRight
          className="shrink-0 transition-transform group-hover/url:-translate-y-0.5 group-hover/url:translate-x-0.5"
          aria-hidden="true"
        />
      </a>
    ) : null}
  </div>
);

const ProjectContent = ({ project, isViewed, onOpen }) => {
  const extraTech = project.tech.length - VISIBLE_TECH;

  return (
    <div className="flex h-full flex-col p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em]"
          style={{
            color: project.color,
            borderColor: hexToRgba(project.color, 0.3),
            background: hexToRgba(project.color, 0.08)
          }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: project.color }} />
          {project.category}
        </span>
        {isViewed ? <ViewedBadge /> : null}
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="font-display text-3xl font-semibold leading-none tracking-tightest text-mist sm:text-4xl">
          {project.title}
        </h3>
        <p className="font-serif text-lg italic text-white/50">{project.subtitle}</p>
      </div>
      <p className="mt-3 text-pretty text-[14.5px] leading-6 text-white/60">{project.description}</p>

      <ul className="mt-4 space-y-1.5">
        {project.highlights.map((highlight) => (
          <li key={highlight} className="flex gap-2.5 text-[13px] leading-[1.55] text-white/55">
            <span
              className="mt-[3px] flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full"
              style={{ background: hexToRgba(project.color, 0.16), color: project.color }}
            >
              <FiCheck className="text-[9px]" aria-hidden="true" />
            </span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-col gap-4 pt-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, VISIBLE_TECH).map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
          {extraTech > 0 ? (
            <span className="chip text-white/40" title={project.tech.slice(VISIBLE_TECH).join(", ")}>
              +{extraTech}
            </span>
          ) : null}
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <ActionLink
            href={project.demoUrl}
            size="sm"
            icon={project.demoLabel === "Demo Video" ? FiPlayCircle : undefined}
            onClick={onOpen}
          >
            {project.demoLabel}
          </ActionLink>
          <ActionLink href={project.githubUrl} size="sm" icon={FiGithub} onClick={onOpen} variant="ghost">
            Source code
          </ActionLink>
        </div>
      </div>
    </div>
  );
};

const FeaturedCard = ({ project, index, total, isViewed, onOpen }) => {
  const reversed = index % 2 === 1;

  return (
    <Reveal amount={0.15}>
      <SpotlightCard
        as="article"
        color={project.color}
        className="group/card overflow-hidden rounded-[28px] border border-white/10 bg-ink-800"
      >
        <div
          className="absolute inset-x-0 top-0 z-10 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
          aria-hidden="true"
        />
        <div
          className={`grid ${
            reversed ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]" : "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
          }`}
        >
          <div className={`p-2.5 ${reversed ? "lg:order-first" : "lg:order-last"}`}>
            <ProjectVisual project={project} index={index} total={total} onOpen={onOpen} />
          </div>
          <ProjectContent project={project} isViewed={isViewed} onOpen={onOpen} />
        </div>
      </SpotlightCard>
    </Reveal>
  );
};

const FeaturedWork = ({ isViewed, markViewed }) => (
  <section id="work" className="relative py-24 sm:py-32">
    <div className="shell">
      <SectionHeading
        index="01"
        eyebrow="Selected work"
        title={
          <>
            Products I've <Serif className="text-volt">shipped</Serif>.
          </>
        }
        description={`${featuredProjects.length} flagship builds: AI tools, marketplaces and interactive experiences. Every one is live on the web, with its source open on GitHub.`}
      />

      <div className="flex flex-col gap-5">
        {featuredProjects.map((project, index) => (
          <FeaturedCard
            key={project.id}
            project={project}
            index={index}
            total={featuredProjects.length}
            isViewed={isViewed(project.id)}
            onOpen={() => markViewed(project.id)}
          />
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedWork;
