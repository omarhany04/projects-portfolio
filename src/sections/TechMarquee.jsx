import React from "react";
import {
  SiArduino,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiExpress,
  SiFramer,
  SiGooglegemini,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedux,
  SiScikitlearn,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite
} from "react-icons/si";

const rowOne = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "TypeScript", icon: SiTypescript },
  { name: "JavaScript", icon: SiJavascript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Three.js", icon: SiThreedotjs },
  { name: "Vite", icon: SiVite },
  { name: "Redux", icon: SiRedux },
  { name: "Gemini", icon: SiGooglegemini }
];

const rowTwo = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Express", icon: SiExpress },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Prisma", icon: SiPrisma },
  { name: "Supabase", icon: SiSupabase },
  { name: "MongoDB", icon: SiMongodb },
  { name: "MySQL", icon: SiMysql },
  { name: "Docker", icon: SiDocker },
  { name: "Nginx", icon: SiNginx },
  { name: "Python", icon: SiPython },
  { name: "PyTorch", icon: SiPytorch },
  { name: "scikit-learn", icon: SiScikitlearn },
  { name: "C++", icon: SiCplusplus },
  { name: ".NET", icon: SiDotnet },
  { name: "Linux", icon: SiLinux },
  { name: "Arduino", icon: SiArduino }
];

const MarqueeRow = ({ items, reverse = false, duration }) => (
  <div className="mask-fade-x pause-on-hover flex overflow-hidden">
    <div
      className={`flex w-max shrink-0 ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
      style={{ "--marquee-duration": `${duration}s` }}
    >
      {[...items, ...items, ...items, ...items].map(({ name, icon: Icon }, index) => (
        <span
          key={`${name}-${index}`}
          aria-hidden={index >= items.length ? "true" : undefined}
          className="group mx-2 inline-flex items-center gap-3 rounded-full border border-white/[0.07] bg-white/[0.02] px-5 py-3 text-sm font-medium text-white/55 transition-colors hover:border-volt/40 hover:text-mist"
        >
          <Icon className="text-lg text-white/40 transition-colors group-hover:text-volt" aria-hidden="true" />
          {name}
        </span>
      ))}
    </div>
  </div>
);

/** Two opposite-scrolling rows of the tools used across the projects. */
const TechMarquee = () => (
  <section aria-label="Technologies" className="relative border-y border-white/[0.06] bg-ink-900/60 py-10">
    <div className="shell mb-7 flex items-center justify-between gap-6">
      <span className="eyebrow">Toolbox across the work</span>
      <span className="hidden font-mono text-[11px] text-white/30 sm:block">hover to pause</span>
    </div>
    <div className="flex flex-col gap-3">
      <MarqueeRow items={rowOne} duration={45} />
      <MarqueeRow items={rowTwo} duration={60} reverse />
    </div>
  </section>
);

export default TechMarquee;
