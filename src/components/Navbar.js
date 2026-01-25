import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <Link to="/" className="navbar-logo">
        <img src={logo} alt="Ayura Naturals" />
        <span>Ayura Naturals</span>
      </Link>

      {/* Navigation Links */}
      <div className="navbar-links">
        <NavItem to="/">Home</NavItem>
        <NavItem to="/treatments">Treatments</NavItem>
        <NavItem to="/products">Products</NavItem>
        <NavItem to="/gallery">Gallery</NavItem>
        <NavItem to="/about">About</NavItem>
        <NavItem to="/contact">Contact</NavItem>
      </div>
    </nav>
  );
}

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        isActive ? "nav-link active" : "nav-link"
      }
    >
      {children}
    </NavLink>
  );
}
