import React from "react";
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { owner } from "../data/projectsData";

const links = [
  { href: owner.github, label: "GitHub", icon: FiGithub },
  { href: owner.linkedin, label: "LinkedIn", icon: FiLinkedin },
  { href: `mailto:${owner.email}`, label: "Email", icon: FiMail }
];

const Footer = () => (
  <footer className="pb-10">
    <div className="shell flex flex-col gap-6 border-t border-white/[0.08] pt-8 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
      <span>
        © {new Date().getFullYear()} {owner.name} · Projects portfolio
      </span>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {links.map(({ href, label, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition hover:text-mist"
          >
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
        <a href="#top" className="group inline-flex items-center gap-2 transition hover:text-mist">
          Back to top
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition group-hover:-translate-y-1 group-hover:border-volt/50 group-hover:text-volt">
            <FiArrowUp aria-hidden="true" />
          </span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
