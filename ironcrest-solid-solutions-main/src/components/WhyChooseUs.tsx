import { Shield, Zap, Award, Building, Users } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";

const reasons = [
  { icon: Shield, title: "Reliable & Professional", desc: "Trusted services delivered with precision and care." },
  { icon: Building, title: "Multi-Industry Capability", desc: "Serving corporate, government, and private sectors." },
  { icon: Zap, title: "Efficient Service Delivery", desc: "Fast turnarounds without compromising quality." },
  { icon: Award, title: "Committed to Excellence", desc: "Exceeding expectations on every project." },
  { icon: Users, title: "Built on Strong Foundations", desc: "Discipline, integrity, and hard work at our core." },
];

const WhyChooseUs = () => {
  const ref = useScrollFadeIn();

  return (
    <section className="section-padded section-bg" ref={ref}>
      <div className="container">
        <div className="why-header section-fade-in">
          <h2 className="section-title">
            Why <span className="text-blue">Choose Us</span>
          </h2>
          <p>We bring strength, reliability, and professionalism to every project we undertake.</p>
        </div>

        <div className="why-grid">
          {reasons.map((item, i) => (
            <div
              key={item.title}
              className="section-fade-in glass-card"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="icon-circle">
                <item.icon size={28} />
              </div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
