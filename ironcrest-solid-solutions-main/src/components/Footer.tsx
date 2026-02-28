import { Link } from "react-router-dom";
import { Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <h3>Iron<span className="text-blue">Crest</span></h3>
            <p>IronCrest Integrated Services (Pty) Ltd — Built on Strength. Driven by Service.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              {["Home", "About", "Services", "Projects", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="footer-link"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer-heading">Contact Info</h4>
            <a href="tel:0638695662" className="footer-contact-item">
              <Phone size={14} /> 063 869 5662
            </a>
            <a href="tel:0737845419" className="footer-contact-item">
              <Phone size={14} /> 073 784 5419
            </a>
            <a href="mailto:ironcrestintegratedservices@gmail.com" className="footer-contact-item">
              <Mail size={14} /> ironcrestintegratedservices@gmail.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} IronCrest Integrated Services (Pty) Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
