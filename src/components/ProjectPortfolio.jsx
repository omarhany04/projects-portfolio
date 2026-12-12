import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaExternalLinkAlt,
  FaGithub,
  FaGlobe,
  FaLinkedinIn,
  FaPlayCircle,
  FaSearch,
  FaTimes
} from "react-icons/fa";
import { owner, productionProjects, projects } from "../data/projectsData";

const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
const featuredProjectOrder = [
  "litebite",
  "booky",
  "shipstack",
  "nasa-center",
  "wanderlust",
  "gesture-earth",
  "3arabety"
];

const linkButtonBase =
  "inline-flex h-10 items-center justify-center gap-2 rounded-lg border px-3 text-sm font-semibold transition";

const getInitialsBackground = (project) =>
  `linear-gradient(135deg, ${project.color}24, rgba(255,255,255,0.04)), radial-gradient(circle at 20% 20%, ${project.color}44, transparent 28%)`;

const ActionLink = ({ href, children, icon: Icon, onClick, variant = "primary" }) => {
  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      data-cursor="pointer"
      onClick={onClick}
      className={
        variant === "primary"
          ? `${linkButtonBase} border-transparent bg-white text-slate-950 hover:bg-teal-100`
          : `${linkButtonBase} border-white/12 bg-white/[0.03] text-white/75 hover:border-white/25 hover:text-white`
      }
    >
      <Icon className="text-xs" />
      <span>{children}</span>
    </a>
  );
};

const ViewedBadge = () => (
  <div
    className="absolute bottom-3 right-3 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-300/40 bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20"
    title="Viewed"
    aria-label="Viewed project"
  >
    <FaCheck className="text-sm" />
  </div>
);

const ProjectVisual = ({ project, compact = false, stretch = false }) => (
  <div
    className={`flex flex-col overflow-hidden rounded-lg border border-white/10 ${
      compact ? "h-36" : stretch ? "h-48 md:h-56 md:self-start" : "h-52 md:h-56"
    }`}
    style={{ background: getInitialsBackground(project) }}
  >
    <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} preview`}
          className={`h-full w-full object-contain ${compact ? "p-3" : "p-5"}`}
          loading="lazy"
        />
      ) : (
        <div className="flex h-full items-center justify-center">
          <span
            className="font-display text-4xl font-bold text-white md:text-5xl"
            style={{ textShadow: `0 0 34px ${project.color}80` }}
          >
            {project.mark}
          </span>
        </div>
      )}
    </div>
    <div className="flex shrink-0 items-center justify-between bg-slate-950/82 px-4 py-2.5 backdrop-blur">
      <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] uppercase text-white/70">
        {project.category}
      </span>
      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.color }} />
    </div>
  </div>
);

const FeaturedProject = ({ project, index, isViewed, onProjectAction }) => (
  <motion.article
    className="relative grid items-start gap-4 rounded-lg border border-white/10 bg-white/[0.035] p-3 shadow-2xl shadow-black/20 backdrop-blur md:grid-cols-[240px_1fr] lg:grid-cols-[280px_1fr]"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ delay: index * 0.06, duration: 0.45 }}
  >
    <ProjectVisual project={project} stretch />
    <div className="flex h-full flex-col gap-3">
      <div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <span
            className="rounded-md px-2.5 py-1 font-mono text-xs font-semibold uppercase"
            style={{ backgroundColor: `${project.color}1f`, color: project.color }}
          >
            Featured
          </span>
          <span className="font-mono text-xs text-white/35">{project.subtitle}</span>
        </div>
        <h2 className="font-display text-xl font-bold text-white">{project.title}</h2>
        <p className="mt-1.5 max-w-3xl text-sm leading-5 text-white/62">
          {project.description}
        </p>
        <ul className="mt-3 space-y-1">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5 text-[13px] leading-5 text-white/58">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: project.color }} />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto flex flex-col gap-2 xl:flex-row xl:items-end xl:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 8).map((tech) => (
            <span key={tech} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-white/56">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <ActionLink
            href={project.demoUrl}
            icon={project.demoLabel === "Demo Video" ? FaPlayCircle : FaExternalLinkAlt}
            onClick={onProjectAction}
          >
            {project.demoLabel}
          </ActionLink>
          <ActionLink href={project.githubUrl} icon={FaGithub} onClick={onProjectAction} variant="secondary">
            GitHub
          </ActionLink>
        </div>
      </div>
    </div>
    {isViewed ? <ViewedBadge /> : null}
  </motion.article>
);

const ProjectCard = ({ project, index, isViewed, onProjectAction }) => (
  <motion.article
    className="relative flex h-full flex-col rounded-lg border border-white/10 bg-white/[0.032] p-4 backdrop-blur transition hover:border-white/20 hover:bg-white/[0.055]"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ delay: Math.min(index * 0.035, 0.24), duration: 0.35 }}
  >
    <div className="flex flex-1 flex-col">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-1 text-sm text-white/42">{project.subtitle}</p>
        </div>
        <span
          className="rounded-md px-2 py-1 font-mono text-[10px] font-semibold uppercase"
          style={{ backgroundColor: `${project.color}1f`, color: project.color }}
        >
          {project.mark}
        </span>
      </div>
      <p className="line-clamp-3 text-sm leading-6 text-white/56">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tech.slice(0, 5).map((tech) => (
          <span key={tech} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-white/50">
            {tech}
          </span>
        ))}
        {project.tech.length > 5 ? (
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-white/42">
            +{project.tech.length - 5}
          </span>
        ) : null}
      </div>
      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <ActionLink
          href={project.demoUrl}
          icon={project.demoLabel === "Demo Video" ? FaPlayCircle : FaExternalLinkAlt}
          onClick={onProjectAction}
        >
          {project.demoLabel}
        </ActionLink>
        <ActionLink href={project.githubUrl} icon={FaGithub} onClick={onProjectAction} variant="secondary">
          GitHub
        </ActionLink>
      </div>
    </div>
    {isViewed ? <ViewedBadge /> : null}
  </motion.article>
);

const ProductionProjectCard = ({ project, index, isViewed, onProjectAction }) => (
  <motion.article
    className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-slate-950/70 p-5 shadow-xl shadow-black/10 transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.045]"
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ delay: Math.min(index * 0.055, 0.25), duration: 0.4 }}
  >
    <div
      className="absolute inset-x-0 top-0 h-px opacity-80"
      style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
    />
    <div className="flex items-start justify-between gap-4">
      <div
        className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white font-display text-lg font-black"
        style={{ borderColor: `${project.color}45`, color: project.color }}
      >
        {project.logo ? (
          <img
            src={project.logo}
            alt={`${project.title} logo`}
            className="h-full w-full object-contain p-1.5"
            loading="lazy"
          />
        ) : (
          project.mark
        )}
      </div>
      <div className="flex flex-wrap justify-end gap-2">
        <span className="rounded-md border border-white/10 bg-white/[0.035] px-2 py-1 font-mono text-[10px] uppercase text-white/48">
          {project.sector}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-300/20 bg-emerald-400/10 px-2 py-1 font-mono text-[10px] uppercase text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
          Live
        </span>
        {isViewed ? (
          <span
            className="flex h-7 w-7 items-center justify-center rounded-md border border-emerald-300/25 bg-emerald-400 text-slate-950"
            title="Viewed"
            aria-label="Viewed website"
          >
            <FaCheck className="text-xs" />
          </span>
        ) : null}
      </div>
    </div>

    <div className="mt-5">
      <h3 className="font-display text-xl font-bold text-white">{project.title}</h3>
      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        onClick={onProjectAction}
        className="mt-1 inline-flex items-center gap-2 text-sm transition hover:text-white"
        style={{ color: project.color }}
      >
        <FaGlobe className="text-xs" />
        {project.domain}
      </a>
      <p className="mt-4 text-sm leading-6 text-white/58">{project.description}</p>
    </div>

    <div className="mt-5 flex flex-wrap gap-2">
      {project.features.map((feature) => (
        <span key={feature} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/52">
          {feature}
        </span>
      ))}
    </div>

    <div className="mt-auto flex items-end justify-between gap-4 border-t border-white/8 pt-5">
      <div>
        <p className="text-xs font-semibold text-white/70">Sole developer</p>
        <p className="mt-1 text-[11px] text-white/34">Private source · Production system</p>
      </div>
      <ActionLink href={project.url} icon={FaExternalLinkAlt} onClick={onProjectAction}>
        Visit website
      </ActionLink>
    </div>
  </motion.article>
);

const ProjectPortfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [viewedProjectIds, setViewedProjectIds] = useState(() => {
    if (typeof window === "undefined") {
      return [];
    }

    try {
      return JSON.parse(window.localStorage.getItem("viewedProjectIds") || "[]");
    } catch {
      return [];
    }
  });

  const featuredProjects = projects
    .filter((project) => project.featured)
    .sort((firstProject, secondProject) => {
      return featuredProjectOrder.indexOf(firstProject.id) - featuredProjectOrder.indexOf(secondProject.id);
    });
  const liveCount = projects.filter((project) => project.demoUrl).length + productionProjects.length;

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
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

      return matchesCategory && (!normalizedQuery || haystack.includes(normalizedQuery));
    });
  }, [activeCategory, query]);

  const markProjectViewed = (projectId) => {
    setViewedProjectIds((currentIds) => {
      if (currentIds.includes(projectId)) {
        return currentIds;
      }

      const nextIds = [...currentIds, projectId];
      window.localStorage.setItem("viewedProjectIds", JSON.stringify(nextIds));
      return nextIds;
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/82 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-400 text-sm font-black text-slate-950">
              OH
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-sm font-semibold text-white">{owner.name}</span>
              <span className="block truncate text-xs text-white/42">Projects Portfolio</span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <a
              href={owner.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/64 transition hover:border-white/25 hover:text-white"
            >
              <FaGithub />
            </a>
            <a
              href={owner.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white/64 transition hover:border-white/25 hover:text-white"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="grid-pattern absolute inset-0 opacity-[0.08]" />
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:py-20">
            <motion.div
              className="max-w-4xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <h1 className="font-display text-4xl font-black text-white sm:text-5xl md:text-6xl">
                Omar Hany Projects
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white/62">
                A focused portfolio of live production websites, shipped web apps, AI products, backend systems,
                data projects, security work, and embedded prototypes.
              </p>
            </motion.div>

            <motion.div
              className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.4 }}
            >
              {[
                { label: "Portfolio projects", value: projects.length + productionProjects.length },
                { label: "Production websites", value: productionProjects.length },
                { label: "Live experiences", value: liveCount },
                { label: "Categories", value: categories.length - 1 }
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                  <div className="font-display text-3xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-sm text-white/46">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="border-b border-white/10 py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-teal-300">Selected Work</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">Featured Projects</h2>
              </div>
              <a
                href="#production"
                className="hidden h-10 items-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-white/70 transition hover:border-white/25 hover:text-white sm:inline-flex"
              >
                Production work
                <FaArrowRight className="text-xs" />
              </a>
            </div>
            <div className="space-y-5">
              {featuredProjects.map((project, index) => (
                <FeaturedProject
                  key={project.id}
                  project={project}
                  index={index}
                  isViewed={viewedProjectIds.includes(project.id)}
                  onProjectAction={() => markProjectViewed(project.id)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="production" className="relative overflow-hidden border-b border-white/10 py-14">
          <div className="grid-pattern absolute inset-0 opacity-[0.05]" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
            <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-semibold uppercase text-teal-300">Commercial Work</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">
                  Solo-Built. Live in Production.
                </h2>
                <p className="mt-3 text-sm leading-6 text-white/55 md:text-base">
                  Commercial websites I designed, developed, and launched end-to-end as the sole developer. Their
                  source repositories are private; the live products are available to explore below.
                </p>
              </div>
              <a
                href="#directory"
                className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-white/70 transition hover:border-white/25 hover:text-white"
              >
                Project directory
                <FaArrowRight className="text-xs" />
              </a>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {productionProjects.map((project, index) => (
                <ProductionProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isViewed={viewedProjectIds.includes(project.id)}
                  onProjectAction={() => markProjectViewed(project.id)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="directory" className="py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-6">
            <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase text-teal-300">Project Directory</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-white md:text-3xl">All Projects</h2>
              </div>
              <label className="relative block w-full lg:w-[360px]">
                <span className="sr-only">Search projects</span>
                <FaSearch className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-white/35" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by name, tech, or category"
                  className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.035] pl-10 pr-10 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-teal-300/50"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-white/45 transition hover:bg-white/10 hover:text-white"
                  >
                    <FaTimes className="text-xs" />
                  </button>
                ) : null}
              </label>
            </div>

            <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`h-10 shrink-0 rounded-lg border px-3 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "border-teal-300 bg-teal-300 text-slate-950"
                      : "border-white/10 bg-white/[0.03] text-white/58 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="mb-5 text-sm text-white/42">
              {filteredProjects.length} project{filteredProjects.length === 1 ? "" : "s"}
            </div>

            {filteredProjects.length ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    isViewed={viewedProjectIds.includes(project.id)}
                    onProjectAction={() => markProjectViewed(project.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-8 text-center text-white/50">
                No matching projects.
              </div>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 text-sm text-white/42 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>{owner.name} Projects Portfolio</span>
          <a href={`mailto:${owner.email}`} className="transition hover:text-white">
            {owner.email}
          </a>
        </div>
      </footer>
    </div>
  );
};

export default ProjectPortfolio;
