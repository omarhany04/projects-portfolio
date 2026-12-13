import { productionProjects, projects } from "../data/projectsData";

const featuredProjectOrder = [
  "litebite",
  "booky",
  "shipstack",
  "nasa-center",
  "wanderlust",
  "gesture-earth",
  "3arabety"
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => featuredProjectOrder.indexOf(a.id) - featuredProjectOrder.indexOf(b.id));

export const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];

export const categoryCounts = categories.reduce((counts, category) => {
  counts[category] =
    category === "All" ? projects.length : projects.filter((project) => project.category === category).length;
  return counts;
}, {});

export const stats = {
  total: projects.length + productionProjects.length,
  production: productionProjects.length,
  live: projects.filter((project) => project.demoUrl).length + productionProjects.length,
  categories: categories.length - 1
};

export const hexToRgba = (hex, alpha = 1) => {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? value.split("").map((char) => char + char).join("") : value;
  const number = parseInt(full, 16);
  const r = (number >> 16) & 255;
  const g = (number >> 8) & 255;
  const b = number & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

export const spotlightStyle = (hex) => ({
  "--spot": hexToRgba(hex, 0.12),
  "--spot-strong": hexToRgba(hex, 0.7)
});

export const prettyUrl = (url) => {
  if (!url) {
    return "";
  }

  try {
    const { hostname, pathname } = new URL(url);
    const path = pathname === "/" ? "" : pathname.replace(/\/$/, "");
    return `${hostname.replace(/^www\./, "")}${path.length > 18 ? "" : path}`;
  } catch {
    return url;
  }
};
