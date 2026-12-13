import React from "react";
import { owner } from "../data/projectsData";

const Footer = () => (
  <footer className="pb-10">
    <div className="shell border-t border-white/[0.08] pt-8 text-center text-sm text-white/40">
      © {new Date().getFullYear()} {owner.name} · Projects portfolio
    </div>
  </footer>
);

export default Footer;
