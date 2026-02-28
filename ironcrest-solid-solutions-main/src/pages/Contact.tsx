import { useState } from "react";
import { Phone, Mail, User } from "lucide-react";
import { useScrollFadeIn } from "@/hooks/useScrollFadeIn";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const ref = useScrollFadeIn();
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Message Sent!", description: "Thank you for reaching out. We'll get back to you soon." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <main className="pt-nav" ref={ref}>
      {/* Header */}
      <section className="page-header section-fade-in">
        <h1>Contact <span className="text-blue">Us</span></h1>
        <p>Get in touch with us for any enquiries or to request a quote.</p>
      </section>

      <section className="section-padded">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="section-fade-in">
              <h2 className="section-title mb-6">Get In <span className="text-blue">Touch</span></h2>
              <div className="contact-info-list">
                <a href="tel:0638695662" className="contact-info-item">
                  <div className="contact-icon"><Phone size={18} /></div>
                  063 869 5662
                </a>
                <a href="tel:0737845419" className="contact-info-item">
                  <div className="contact-icon"><Phone size={18} /></div>
                  073 784 5419
                </a>
                <a href="mailto:ironcrestintegratedservices@gmail.com" className="contact-info-item">
                  <div className="contact-icon"><Mail size={18} /></div>
                  ironcrestintegratedservices@gmail.com
                </a>
              </div>

              <div className="glass-card ceo-card">
                <div className="ceo-header">
                  <User size={20} />
                  <span>CEO & Director</span>
                </div>
                <p className="ceo-name">Njabulo Wiseman Motywala</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="section-fade-in" style={{ transitionDelay: "0.2s" }}>
              <form onSubmit={handleSubmit} className="glass-card contact-form">
                <h3>Send Us a Message</h3>
                <div className="form-group">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <input
                    type="tel"
                    placeholder="Your Phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <textarea
                    placeholder="Your Message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    className="form-input"
                  />
                </div>
                <button type="submit" className="form-submit">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
