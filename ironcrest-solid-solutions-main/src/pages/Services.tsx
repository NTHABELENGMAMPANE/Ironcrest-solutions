import {
  Wrench, Hammer, Building2, Sparkles, Package, FolderKanban, HardHat, Construction,
  CheckCircle
} from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const services = [
  { icon: Hammer, title: "General Contracting", desc: "Comprehensive contracting services for diverse project needs." },
  { icon: Wrench, title: "Maintenance & Repairs", desc: "Reliable upkeep and repair solutions for facilities and infrastructure." },
  { icon: Building2, title: "Facility Support Services", desc: "End-to-end facility management and support." },
  { icon: Sparkles, title: "Cleaning & Hygiene Services", desc: "Professional cleaning for commercial and industrial spaces." },
  { icon: Package, title: "Supply & Procurement", desc: "Efficient sourcing and procurement of materials and equipment." },
  { icon: FolderKanban, title: "Project Support Services", desc: "Expert project coordination and administrative support." },
  { icon: HardHat, title: "Labour & Operational Support", desc: "Skilled and semi-skilled labour deployment." },
  { icon: Construction, title: "Construction & Infrastructure", desc: "Infrastructure development and construction support." },
];

const commitments = [
  "Quality execution",
  "Timely delivery",
  "Safety & compliance",
  "Client satisfaction",
];

const Services = () => {
  const ref = useScrollFadeIn();

  return (
    <main className="pt-nav" ref={ref}>
      {/* Header */}
      <section className="page-header section-fade-in">
        <h1>Our <span className="text-blue">Services</span></h1>
        <p>
          A broad range of integrated service solutions tailored to meet the needs of corporate entities, government
          institutions, and private sector clients.
        </p>
      </section>

      {/* Service Grid */}
      <section className="section-padded">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <div
                key={s.title}
                className="section-fade-in glass-card service-card"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="icon-circle">
                  <s.icon size={28} />
                </div>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="section-padded section-bg">
        <div className="container">
          <div className="commitment-center section-fade-in">
            <h2 className="section-title">Our <span className="text-blue">Commitment</span></h2>
            <p className="section-text">
              At IronCrest Integrated Services, every assignment is approached with discipline, structure, and attention to
              detail. Our goal is not just to complete projects — but to build long-term partnerships.
            </p>
            <div className="commitment-grid">
              {commitments.map((c) => (
                <div key={c} className="commitment-item">
                  <CheckCircle size={20} />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Services;
