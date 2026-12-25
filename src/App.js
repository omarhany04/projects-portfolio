import React from "react";
import ScrollProgress from "./components/ScrollProgress";
import useViewedProjects from "./hooks/useViewedProjects";
import About from "./sections/About";
import FeaturedWork from "./sections/FeaturedWork";
import Footer from "./sections/Footer";
import Hero from "./sections/hero/Hero";
import Navbar from "./sections/Navbar";
import ProductionWork from "./sections/ProductionWork";
import ProjectArchive from "./sections/ProjectArchive";
import TechMarquee from "./sections/TechMarquee";

function App() {
  const { isViewed, markViewed } = useViewedProjects();

  return (
    <div className="relative min-h-screen">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TechMarquee />
        <FeaturedWork isViewed={isViewed} markViewed={markViewed} />
        <ProductionWork isViewed={isViewed} markViewed={markViewed} />
        <ProjectArchive isViewed={isViewed} markViewed={markViewed} />
        <About />
      </main>
      <Footer />
    </div>
  );
}

export default App;
