import "./Home.css";
import logo from "../assets/images/logo.png";
import heroBg from "../assets/images/Home.jpeg";
import { scrollToSection } from "../utils/scrollTo";

const WHY_ITEMS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Authentic Ayurveda",
    desc: "Traditional treatments based on ancient Ayurvedic principles.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
        <circle cx="12" cy="8" r="4" /><path d="M6 21v-2a6 6 0 0112 0v2" />
      </svg>
    ),
    title: "Personalized Care",
    desc: "Every treatment is customized to your body and lifestyle.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    title: "Natural Medicines",
    desc: "Pure herbal oils and medicines prepared with care.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="32" height="32">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: "Trusted by Clients",
    desc: "High satisfaction and long-term healing results.",
  },
];

const TESTIMONIALS = [
  {
    quote: "Excellent treatments and very calming environment. Highly recommended.",
    author: "Saman P.",
  },
  {
    quote: "My back pain reduced significantly after Kati Basti therapy.",
    author: "Nadeesha K.",
  },
  {
    quote: "Very professional and authentic Ayurvedic care.",
    author: "Tharindu R.",
  },
];

export default function Home() {
  return (
    <>
      <section
        id="home"
        className="hero"
        style={{ backgroundImage: `linear-gradient(rgba(27,67,50,0.55), rgba(27,67,50,0.65)), url(${heroBg})` }}
      >
        <div className="hero__content container fade-up">
          <img src={logo} alt="Ayura Naturals" className="hero__logo" />
          <p className="hero__eyebrow">Authentic Ayurvedic Wellness</p>
          <h1>Ayura Naturals</h1>
          <p className="hero__tagline">
            Authentic Ayurvedic Medical Center &amp; Natural Products
          </p>
          <div className="hero__actions">
            <button type="button" className="btn btn-primary" onClick={() => scrollToSection("appointment")}>
              Book Treatment
            </button>
            <button type="button" className="btn btn-secondary hero__btn-outline" onClick={() => scrollToSection("products")}>
              View Products
            </button>
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <h2 className="section-title">Why Choose Ayura Naturals</h2>
          <p className="section-subtitle">
            Experience the healing power of Ayurveda with personalized care and natural remedies.
          </p>
          <div className="why-grid">
            {WHY_ITEMS.map((item) => (
              <div className="why-card card" key={item.title}>
                <div className="why-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Real stories from people who found healing with us.</p>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testimonial-card card" key={t.author}>
                <div className="testimonial-card__stars">★★★★★</div>
                <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                <span className="testimonial-card__author">&mdash; {t.author}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner__inner">
          <div>
            <h2>Begin Your Healing Journey</h2>
            <p>Book a consultation or explore our natural Ayurvedic products today.</p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => scrollToSection("contact")}>
            Get in Touch
          </button>
        </div>
      </section>
    </>
  );
}
