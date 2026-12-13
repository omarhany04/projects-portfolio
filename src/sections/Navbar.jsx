import React, { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { owner } from "../data/projectsData";
import { EASE_OUT_EXPO } from "../ui/Reveal";

const links = [
  { id: "work", label: "Featured", short: "Featured" },
  { id: "production", label: "Production", short: "Live" },
  { id: "archive", label: "More", short: "More" }
];

const useActiveSection = (ids) => {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    const handleTop = () => {
      if (window.scrollY < window.innerHeight * 0.5) {
        setActive(null);
      }
    };

    window.addEventListener("scroll", handleTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTop);
    };
  }, [ids]);

  return active;
};

const sectionIds = links.map((link) => link.id);

const Navbar = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 24);
    setHidden(latest > previous && latest > 640);
  });

  return (
      <motion.header
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: hidden ? -90 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
      >
        <nav
          aria-label="Main"
          className={`flex w-full max-w-[1240px] items-center justify-between gap-2 rounded-full border px-2 py-2 transition-all duration-500 ${
            scrolled
              ? "border-white/10 bg-ink/70 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2.5 rounded-full pl-1 pr-2 md:min-w-[150px]" aria-label="Back to top">
            <img
              src="/avatar.jpg"
              alt=""
              width="40"
              height="40"
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-volt/70 ring-offset-2 ring-offset-ink transition duration-500 group-hover:scale-110 group-hover:ring-volt"
            />
            <span className="whitespace-nowrap font-display text-sm font-semibold tracking-tight text-mist">
              {owner.name}
            </span>
          </a>

          <ul className="flex items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-md">
            {links.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id} className="relative">
                  {isActive ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-white/10"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <a
                    href={`#${link.id}`}
                    className={`relative block rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors sm:px-4 ${
                      isActive ? "text-mist" : "text-white/55 hover:text-mist"
                    }`}
                  >
                    <span className="sm:hidden">{link.short}</span>
                    <span className="hidden sm:inline">{link.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center justify-end gap-1 pr-1 md:flex md:min-w-[150px]">
            <a
              href={owner.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-mist"
            >
              <FiGithub />
            </a>
            <a
              href={owner.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-mist"
            >
              <FiLinkedin />
            </a>
            <a
              href={`mailto:${owner.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full text-white/60 transition hover:bg-white/10 hover:text-mist"
            >
              <FiMail />
            </a>
          </div>
        </nav>
      </motion.header>
  );
};

export default Navbar;
