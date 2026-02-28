import { FolderOpen } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const Projects = () => {
  const ref = useScrollFadeIn();

  return (
    <main className="pt-nav" ref={ref}>
      <section className="projects-coming-soon">
        <div className="coming-soon-content section-fade-in">
          <div className="coming-soon-icon">
            <FolderOpen size={40} />
          </div>
          <h1 className="section-title">Our <span className="text-blue">Projects</span></h1>
          <p className="section-text" style={{ maxWidth: 500, margin: "0 auto 1.5rem" }}>
            Our portfolio is growing — exciting projects coming soon.
          </p>
          <div className="shimmer-line" />
        </div>
      </section>
    </main>
  );
};

export default Projects;
