import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { owner } from "../../data/projectsData";
import { stats } from "../../lib/portfolio";
import CountUp from "../../ui/CountUp";
import Magnetic from "../../ui/Magnetic";
import { EASE_OUT_EXPO } from "../../ui/Reveal";
import { Serif } from "../../ui/SectionHeading";
import DotField from "./DotField";
import LogoOrbit from "./LogoOrbit";

const roles = ["AI products", "web platforms", "storefronts", "3D experiences", "systems tools"];

const MaskLine = ({ children, delay = 0 }) => {
  const reduceMotion = useReducedMotion();

  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={reduceMotion ? false : { y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: EASE_OUT_EXPO }}
      >
        {children}
      </motion.span>
    </span>
  );
};

const RotatingWord = () => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }
    const id = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), 2600);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <span className="relative block h-[1.12em] overflow-hidden">
      <span className="sr-only">{roles.join(", ")}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={roles[index]}
          aria-hidden="true"
          className="volt-gradient-text absolute left-0 top-0 block whitespace-nowrap pb-[0.12em] pr-[0.1em]"
          initial={{ y: "100%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
      <span className="invisible block whitespace-nowrap" aria-hidden="true">
        {roles[0]}
      </span>
    </span>
  );
};

const heroStats = [
  { value: stats.total, label: "Total projects" },
  { value: stats.production, label: "Production websites" },
  { value: stats.live, label: "Live experiences" },
  { value: stats.categories, label: "Disciplines" }
];

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE_OUT_EXPO }
});

const Hero = () => (
  <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pb-10 pt-28 sm:pt-32">
    {/* background */}
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div className="absolute -left-[15%] -top-[25%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px] animate-aurora-a rounded-full bg-iris/25 blur-[140px]" />
      <div className="absolute -right-[10%] top-[5%] h-[50vw] max-h-[700px] w-[50vw] max-w-[700px] animate-aurora-b rounded-full bg-volt/[0.09] blur-[140px]" />
      <DotField className="mask-radial absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-ink" />
    </div>

    <div className="shell grid flex-1 items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-8">
      <div className="relative z-10">
        <motion.div {...fadeUp(0)} className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-pulse-dot rounded-full bg-volt" />
            <span className="relative h-2 w-2 rounded-full bg-volt" />
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
            {owner.name} <span className="text-white/30">/</span> {owner.role}
          </span>
        </motion.div>

        <h1 className="font-display text-[clamp(2.7rem,6.6vw,5.4rem)] font-semibold leading-[1] tracking-tightest text-mist">
          <MaskLine delay={0.1}>I design &amp; build</MaskLine>
          <MaskLine delay={0.2}>
            <RotatingWord />
          </MaskLine>
          <MaskLine delay={0.3}>
            that <Serif className="pr-1 text-white/90">actually ship.</Serif>
          </MaskLine>
        </h1>

        <motion.p
          {...fadeUp(0.5)}
          className="mt-8 max-w-xl text-pretty text-base leading-7 text-white/55 sm:text-lg sm:leading-8"
        >
          A curated index of {stats.total} projects: live commercial websites, AI products, full-stack platforms,
          backend systems and low-level OS work, each designed, engineered and shipped end to end.
        </motion.p>

        <motion.div {...fadeUp(0.62)} className="mt-10 flex flex-wrap items-center gap-2 sm:gap-3">
          <Magnetic>
            <a
              href="#work"
              className="group relative inline-flex h-12 items-center gap-3 overflow-hidden rounded-full bg-volt pl-6 pr-2 text-sm font-semibold text-ink shadow-[0_10px_40px_-10px_rgba(198,255,61,0.6)] transition-shadow hover:shadow-[0_14px_50px_-8px_rgba(198,255,61,0.8)]"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-gradient-to-r from-transparent via-white/50 to-transparent" />
              <span className="relative">See the work</span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink text-volt transition-transform duration-500 group-hover:rotate-[-45deg]">
                <FiArrowDown />
              </span>
            </a>
          </Magnetic>
          {[
            { href: owner.github, label: "GitHub", icon: FiGithub },
            { href: owner.linkedin, label: "LinkedIn", icon: FiLinkedin },
            { href: `mailto:${owner.email}`, label: "Email", icon: FiMail }
          ].map(({ href, label, icon: Icon }) => (
            <Magnetic key={label} strength={0.4}>
              <a
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/70 backdrop-blur transition hover:border-white/40 hover:bg-white/10 hover:text-mist sm:h-12 sm:w-12"
              >
                <Icon />
              </a>
            </Magnetic>
          ))}
        </motion.div>
      </div>

      <div className="relative flex items-center justify-center lg:justify-end">
        <LogoOrbit />
      </div>
    </div>

    <motion.dl
      {...fadeUp(0.8)}
      className="shell mt-16 grid grid-cols-2 gap-px overflow-hidden sm:grid-cols-4 lg:mt-12"
    >
      {heroStats.map((stat, index) => (
        <div
          key={stat.label}
          className={`flex flex-col-reverse gap-1 border-t border-white/10 py-5 pr-4 ${index % 2 === 1 ? "pl-4 sm:pl-0" : ""} sm:border-l-0`}
        >
          <dt className="eyebrow">{stat.label}</dt>
          <dd className="font-display text-4xl font-semibold tracking-tight text-mist sm:text-5xl">
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </motion.dl>
  </section>
);

export default Hero;
