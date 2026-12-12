import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "../assets/images/logo.png";
import { scrollToSection } from "../utils/scrollTo";
import { useScrollSpy } from "../hooks/useScrollSpy";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "treatments", label: "Treatments" },
  { id: "products", label: "Products" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleNav = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
    closeMenu();
  };

  return (
    <nav className={`navbar ${scrolled ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
      <div className="navbar__inner container">
        <a
          href="#home"
          className="navbar__logo"
          onClick={(e) => handleNav(e, "home")}
        >
          <img src={logo} alt="Ayura Naturals" />
          <span>Ayura Naturals</span>
        </a>

        <button
          className={`navbar__toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`navbar__links ${menuOpen ? "open" : ""}`}>
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link ${activeSection === id ? "active" : ""}`}
              onClick={(e) => handleNav(e, id)}
            >
              {label}
            </a>
          ))}
          <a
            href="#appointment"
            className="navbar__cta"
            onClick={(e) => handleNav(e, "appointment")}
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
}
