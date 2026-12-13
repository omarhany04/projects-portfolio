import React from "react";
import { FiArrowUpRight, FiCheck } from "react-icons/fi";

const sizes = {
  md: "h-11 px-5 text-sm",
  sm: "h-9 px-3.5 text-[13px]"
};

const variants = {
  primary: "bg-mist text-ink hover:bg-volt",
  ghost:
    "border border-white/15 bg-white/[0.03] text-white/80 hover:border-white/30 hover:bg-white/[0.07] hover:text-white"
};

/** External link styled as a pill button. Renders nothing without an href. */
export const ActionLink = ({ href, icon: Icon, children, onClick, variant = "primary", size = "md", className = "" }) => {
  if (!href) {
    return null;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={onClick}
      className={`group/link inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {Icon ? <Icon className="text-[0.95em]" aria-hidden="true" /> : null}
      <span>{children}</span>
      {variant === "primary" ? (
        <FiArrowUpRight
          aria-hidden="true"
          className="-mr-1 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
        />
      ) : null}
    </a>
  );
};

/** Small pill shown once a visitor has opened one of the project's links. */
export const ViewedBadge = ({ className = "" }) => (
  <span
    className={`inline-flex items-center gap-1 rounded-full border border-emerald-300/25 bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300 ${className}`}
    title="You've opened this project"
  >
    <FiCheck aria-hidden="true" />
    Viewed
  </span>
);
