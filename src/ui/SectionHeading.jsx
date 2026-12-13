import React from "react";
import Reveal from "./Reveal";

/** Italic serif accent used inside headlines. */
export const Serif = ({ children, className = "" }) => (
  <em className={`font-serif font-normal italic tracking-normal ${className}`}>{children}</em>
);

const SectionHeading = ({ title, description, children }) => (
  <div className="mb-12 flex flex-col gap-8 md:mb-16 lg:flex-row lg:items-end lg:justify-between">
    <div className="max-w-3xl">
      <Reveal
        as="h2"
        className="text-balance font-display text-[clamp(2.4rem,5.2vw,4.5rem)] font-semibold leading-[0.98] tracking-tightest text-mist"
      >
        {title}
      </Reveal>
    </div>
    {description || children ? (
      <Reveal delay={0.12} className="max-w-md lg:pb-2">
        {description ? <p className="text-pretty text-[15px] leading-7 text-white/55">{description}</p> : null}
        {children}
      </Reveal>
    ) : null}
  </div>
);

export default SectionHeading;
