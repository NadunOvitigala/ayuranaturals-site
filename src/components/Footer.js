import "./Footer.css";
import logo from "../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* BRAND */}
        <div className="footer-brand">
          <img src={logo} alt="Ayura Naturals" />
          <h3>Ayura Naturals</h3>
          <p>
            Authentic Ayurvedic Medical Center <br />
            & Natural Products
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/treatments">Treatments</a>
          <a href="/products">Products</a>
          <a href="/gallery">Gallery</a>
          <a href="/contact">Contact</a>
        </div>

        {/* CONTACT */}
        <div className="footer-contact">
          <h4>Contact</h4>
          <p>
            📍 <strong>Location:</strong><br />
            <a
              href="https://share.google/jhcQZbqwZk98o71jV"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
            </a>
          </p>
          <p>
            📞 <a href="https://wa.me/94712137626">+94 71 213 7626</a>
          </p>
          <p>
            📧 <a href="mailto:nadunovitigala@gmail.com">
              nadunovitigala@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        © {new Date().getFullYear()} Ayura Naturals. All rights reserved.
      </div>
    </footer>
  );
}
