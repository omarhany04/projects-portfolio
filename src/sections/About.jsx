import React from "react";
import { experience, owner } from "../data/projectsData";
import Reveal from "../ui/Reveal";
import SectionHeading, { Serif } from "../ui/SectionHeading";

const About = () => (
  <section id="about" className="relative isolate py-24 sm:py-32">
    <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 hairline" aria-hidden="true" />

    <div className="shell">
      <SectionHeading
        title={
          <>
            Who&rsquo;s <Serif className="text-volt">behind it</Serif>.
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <Reveal as="p" className="max-w-xl text-pretty text-lg leading-8 text-white/65">
          {owner.about}
        </Reveal>

        <Reveal as="ul" delay={0.1} className="border-t border-white/[0.08]">
          {experience.map((item) => (
            <li
              key={item.place}
              className="flex flex-col gap-1 border-b border-white/[0.08] py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div>
                <h3 className="font-display text-lg font-semibold tracking-tight text-mist">{item.title}</h3>
                <p className="mt-0.5 text-sm leading-6 text-white/55">{item.place}</p>
              </div>
              <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">
                {item.period}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
