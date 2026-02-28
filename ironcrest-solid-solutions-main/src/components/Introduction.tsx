import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import image2 from "@/assets/image-2.jpeg";

const Introduction = () => {
  const ref = useScrollFadeIn();

  return (
    <section className="section-padded" ref={ref}>
      <div className="container">
        <div className="intro-grid">
          <div className="section-fade-in">
            <h2 className="section-title">
              Who <span className="text-blue">We Are</span>
            </h2>
            <p className="section-text">
              IronCrest Integrated Services (Pty) Ltd is a professional multi-service provider committed to delivering
              dependable, efficient, and high-quality solutions to corporate clients, private sector companies, and
              government institutions.
            </p>
            <p className="section-text">
              We operate with integrity, discipline, and a strong foundation built on hard work and excellence.
            </p>
          </div>
          <div className="section-fade-in" style={{ transitionDelay: "0.2s" }}>
            <div className="intro-image-wrapper">
              <img src={image2} alt="IronCrest Team" className="intro-image" />
              <div className="intro-image-overlay" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
