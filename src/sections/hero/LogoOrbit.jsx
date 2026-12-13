import React from "react";
import { motion } from "framer-motion";
import { productionProjects } from "../../data/projectsData";
import { featuredProjects, hexToRgba, stats } from "../../lib/portfolio";
import { EASE_OUT_EXPO } from "../../ui/Reveal";

const outerItems = featuredProjects.map((project) => ({
  id: project.id,
  title: project.title,
  src: project.image,
  color: project.color,
  contain: project.imageFit === "contain",
  background: project.imageBg
}));

const innerItems = productionProjects.map((project) => ({
  id: project.id,
  title: project.title,
  src: project.logo,
  color: project.color,
  contain: true
}));

const Ring = ({ items, radius, duration, reverse = false, tile }) => (
  <div
    className={`absolute inset-0 ${reverse ? "animate-orbit-reverse" : "animate-orbit"}`}
    style={{ "--orbit-duration": `${duration}s` }}
  >
    {items.map((item, index) => (
      <div
        key={item.id}
        className="orbit-item"
        style={{
          "--angle": `${(360 / items.length) * index}deg`,
          "--radius": `calc(var(--size) * ${radius})`,
          width: `calc(var(--size) * ${tile})`,
          height: `calc(var(--size) * ${tile})`,
          marginLeft: `calc(var(--size) * ${-tile / 2})`,
          marginTop: `calc(var(--size) * ${-tile / 2})`
        }}
      >
        <div
          className={`h-full w-full ${reverse ? "animate-orbit" : "animate-orbit-reverse"}`}
          style={{ "--orbit-duration": `${duration}s` }}
        >
          <div
            title={item.title}
            className={`h-full w-full overflow-hidden rounded-[28%] border border-white/15 shadow-2xl transition-transform duration-500 hover:scale-125 ${
              item.contain ? "bg-white p-[14%]" : "bg-ink-700"
            }`}
            style={{
              boxShadow: `0 12px 40px -8px ${hexToRgba(item.color, 0.45)}`,
              ...(item.background ? { background: item.background, padding: "6%" } : null)
            }}
          >
            <img
              src={item.src}
              alt=""
              loading="eager"
              draggable="false"
              className={`h-full w-full ${item.contain ? "object-contain" : "object-cover"}`}
            />
          </div>
        </div>
      </div>
    ))}
  </div>
);

/** Two counter-rotating rings of project logos around a glowing core. */
const LogoOrbit = ({ className = "" }) => (
  <motion.div
    aria-hidden="true"
    className={`pause-on-hover relative aspect-square w-[var(--size)] [--size:300px] sm:[--size:380px] lg:[--size:440px] xl:[--size:500px] ${className}`}
    initial={{ opacity: 0, scale: 0.85, rotate: -12 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 1.6, delay: 0.35, ease: EASE_OUT_EXPO }}
  >
    {/* glow */}
    <div className="absolute inset-[18%] rounded-full bg-iris/30 blur-[70px]" />
    <div className="absolute inset-[30%] rounded-full bg-volt/15 blur-[50px]" />

    {/* ring guides */}
    <div className="absolute inset-[4%] rounded-full border border-dashed border-white/10" />
    <div className="absolute inset-[21%] rounded-full border border-white/[0.07]" />
    <div
      className="absolute inset-[4%] animate-orbit rounded-full [--orbit-duration:9s]"
      style={{
        background: "conic-gradient(from 0deg, transparent 0 70%, rgba(198,255,61,0.85) 100%)",
        WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))",
        mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1px))"
      }}
    />

    {/* core */}
    <div className="absolute inset-[33%] flex flex-col items-center justify-center rounded-full border border-white/10 bg-ink-800/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_30px_80px_-20px_rgba(123,97,255,0.5)] backdrop-blur-md">
      <span className="font-display text-[length:calc(var(--size)*0.13)] font-semibold leading-none tracking-tightest text-mist">
        {stats.total}
      </span>
      <span className="mt-1.5 font-mono text-[length:calc(var(--size)*0.022)] uppercase tracking-[0.2em] text-white/50">
        projects
      </span>
    </div>

    <Ring items={innerItems} radius={0.29} duration={50} reverse tile={0.095} />
    <Ring items={outerItems} radius={0.46} duration={70} tile={0.125} />
  </motion.div>
);

export default LogoOrbit;
