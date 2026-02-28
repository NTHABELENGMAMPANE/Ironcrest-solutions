import { Target, Eye, Shield, CheckCircle, Award, Users, Star } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import logo from "@/assets/logo.png";

const values = [
  { icon: Shield, label: "Integrity" },
  { icon: CheckCircle, label: "Reliability" },
  { icon: Star, label: "Professionalism" },
  { icon: Users, label: "Accountability" },
  { icon: Award, label: "Excellence" },
];

const About = () => {
  const ref = useScrollFadeIn();

  return (
    <main className="pt-nav" ref={ref}>
      {/* Header */}
      <section className="page-header section-fade-in">
        <h1>About <span className="text-blue">Us</span></h1>
        <p>Proudly South African. Built on discipline, resilience, and commitment to excellence.</p>
      </section>

      {/* Who We Are */}
      <section className="section-padded">
        <div className="container">
          <div className="about-who-grid">
            <div className="section-fade-in">
              <h2 className="section-title">Who <span className="text-blue">We Are</span></h2>
              <p className="section-text">
                IronCrest Integrated Services (Pty) Ltd is a proudly South African service provider established with the
                vision of delivering reliable and high-standard services across multiple industries.
              </p>
              <p className="section-text">
                Founded and led by CEO & Director <strong style={{ color: "var(--text-white)" }}>Njabulo Wiseman Motywala</strong>,
                the company is built on discipline, resilience, and a commitment to excellence.
              </p>
            </div>
            <div className="section-fade-in text-center" style={{ transitionDelay: "0.2s" }}>
              <img src={logo} alt="IronCrest Logo" className="about-logo" />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padded section-bg">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="section-fade-in glass-card mv-card">
              <div className="mv-card-header">
                <Target style={{ color: "var(--blue)" }} size={28} />
                <h3>Our Mission</h3>
              </div>
              <p className="section-text">
                To provide dependable integrated service solutions that exceed client expectations through
                professionalism, efficiency, and integrity.
              </p>
            </div>
            <div className="section-fade-in glass-card mv-card" style={{ transitionDelay: "0.15s" }}>
              <div className="mv-card-header">
                <Eye style={{ color: "var(--blue)" }} size={28} />
                <h3>Our Vision</h3>
              </div>
              <p className="section-text">
                To become a trusted and recognized multi-service provider known for strength, reliability, and
                consistent service excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padded">
        <div className="container text-center">
          <h2 className="section-title section-fade-in mb-8">
            Our Core <span className="text-blue">Values</span>
          </h2>
          <div className="values-grid">
            {values.map((v, i) => (
              <div
                key={v.label}
                className="section-fade-in glass-card value-card text-center"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <v.icon size={32} />
                <span>{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
