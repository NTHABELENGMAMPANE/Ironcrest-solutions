import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg-1.jpeg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${heroBg})` }} />
      <div className="hero-overlay" />

      <div className="hero-content">
        <h1 className="hero-title">
          IronCrest <span className="text-blue">Integrated</span> Services
        </h1>
        <p className="hero-subtitle">(Pty) Ltd</p>
        <p className="hero-tagline">Built on Strength. Driven by Service.</p>
        <p className="hero-subtagline">Reliable. Professional. Results Focused.</p>

        <div className="hero-buttons">
          <Link to="/contact" className="btn-primary">Request a Quote</Link>
          <Link to="/contact" className="btn-outline">Contact Us</Link>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-dot">
          <div className="scroll-dot-inner" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
