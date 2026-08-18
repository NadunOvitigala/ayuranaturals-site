import "./Footer.css";
import logo from "../assets/images/logo.png";
import { scrollToSection } from "../utils/scrollTo";

const QUICK_LINKS = [
  { id: "home", label: "Home" },
  { id: "treatments", label: "Treatments" },
  { id: "products", label: "Products" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export default function Footer() {
  const handleLink = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="footer">
      <div className="footer__grid container">
        <div className="footer__brand">
          <img src={logo} alt="Ayura Naturals" />
          <h3>Ayura Naturals</h3>
          <p>
            Authentic Ayurvedic Medical Center &amp; Natural Products
          </p>
        </div>

        <div className="footer__links">
          <h4>Quick Links</h4>
          {QUICK_LINKS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} onClick={(e) => handleLink(e, id)}>
              {label}
            </a>
          ))}
        </div>

        <div className="footer__contact">
          <h4>Contact</h4>
          <p>
            <strong>Location</strong><br />
            <a
              href="https://share.google/jhcQZbqwZk98o71jV"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
            </a>
          </p>
          <p>
            <strong>Phone / WhatsApp</strong><br />
            <a href="https://wa.me/94712137626" target="_blank" rel="noreferrer">
              +94 71 213 7626
            </a>
          </p>
          <p>
            <strong>Email</strong><br />
            <a href="mailto:nadunovitigala@gmail.com">
              nadunovitigala@gmail.com
            </a>
          </p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          &copy; {new Date().getFullYear()} Ayura Naturals. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
