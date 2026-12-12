import { useState } from "react";
import "./Home.css";
import heroBg from "../assets/images/Home.jpeg";
import gallery1 from "../assets/images/gallery1.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery7 from "../assets/images/gallery7.jpeg";
import hairOil from "../assets/images/hair-oil.png";
import coast from "../assets/images/atmosphere/srilanka-coast.jpg";
import Lightbox from "../components/Lightbox";
import { scrollToSection } from "../utils/scrollTo";
import { useReveal } from "../hooks/useReveal";

const VIDEO_CENTER = "https://dc7vbvkz9xywh.cloudfront.net/videos/medical-center.mp4";

const PILLARS = [
  {
    title: "Treatments",
    text: "Traditional therapies for pain, detox, and lasting balance.",
    image: gallery1,
    target: "treatments",
  },
  {
    title: "Natural Products",
    text: "Herbal oils and soaps prepared with pure ingredients.",
    image: hairOil,
    target: "products",
    contain: true,
  },
  {
    title: "Our Center",
    text: "A calm medical space designed for authentic Ayurvedic care.",
    image: gallery7,
    target: "gallery",
  },
];

const CONDITIONS = [
  {
    title: "Arthritis & Joint Pain",
    text: "Herbal therapies to ease inflammation and restore mobility.",
    image: gallery1,
  },
  {
    title: "Sciatica & Back Pain",
    text: "Focused oil treatments for nerve and disc discomfort.",
    image: gallery4,
  },
  {
    title: "Migraine Relief",
    text: "Calming therapies that address stress and imbalance.",
    image: gallery7,
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Excellent treatments and a very calming environment. Highly recommended.",
    author: "Saman P.",
    place: "Sri Lanka",
  },
  {
    quote:
      "My back pain reduced significantly after Kati Basti therapy.",
    author: "Nadeesha K.",
    place: "Sri Lanka",
  },
  {
    quote: "Very professional and authentic Ayurvedic care.",
    author: "Tharindu R.",
    place: "Sri Lanka",
  },
];

export default function Home() {
  const [videoOpen, setVideoOpen] = useState(false);
  const welcomeRef = useReveal();
  const pillarsRef = useReveal();
  const conditionsRef = useReveal();
  const testimonialsRef = useReveal();

  return (
    <>
      <section
        id="home"
        className="hero"
        style={{ "--hero-image": `url(${heroBg})` }}
      >
        <div className="hero__media" aria-hidden="true" />
        <div className="hero__veil" aria-hidden="true" />
        <div className="hero__content container">
          <p className="hero__kicker fade-up">Ayura Naturals · Sri Lanka</p>
          <h1 className="fade-up-delay">
            Experience authentic Ayurveda at a trusted medical center
          </h1>
          <p className="hero__lead fade-up-delay">
            Personalized healing through traditional therapies, herbal medicines,
            and calm clinical care.
          </p>
          <div className="hero__actions fade-up-late">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection("appointment")}
            >
              Book Treatment
            </button>
            <button
              type="button"
              className="btn btn-ghost hero__video-btn"
              onClick={() => setVideoOpen(true)}
            >
              <span className="hero__play" aria-hidden="true" />
              Watch Video
            </button>
          </div>
        </div>
      </section>

      <section className="section welcome-section">
        <div className="container welcome-grid reveal" ref={welcomeRef}>
          <div className="welcome-grid__copy">
            <span className="section-eyebrow">Welcome</span>
            <h2>Rooted in Ayurveda. Guided by Sri Lankan care.</h2>
            <p>
              At Ayura Naturals, we combine time-tested Ayurvedic principles with
              a warm medical-center setting. Every plan is shaped around your
              constitution, lifestyle, and the root cause of imbalance — so
              healing lasts beyond the treatment room.
            </p>
            <button
              type="button"
              className="btn btn-dark"
              onClick={() => scrollToSection("about")}
            >
              Learn More About Us
            </button>
          </div>
          <div className="welcome-grid__media">
            <img src={gallery1} alt="Ayura Naturals treatment room" />
            <img
              className="welcome-grid__secondary"
              src={coast}
              alt="Sri Lanka coastal landscape"
            />
          </div>
        </div>
      </section>

      <section className="section pillars-section">
        <div className="container">
          <span className="section-eyebrow" style={{ textAlign: "center" }}>
            Discover Ayura
          </span>
          <h2 className="section-title">Healing for body, mind, and daily life</h2>
          <p className="section-subtitle">
            Explore our treatments, natural products, and the calm space where
            recovery begins.
          </p>
          <div className="pillars-grid reveal" ref={pillarsRef}>
            {PILLARS.map((item) => (
              <button
                key={item.title}
                type="button"
                className={`pillar-card ${item.contain ? "pillar-card--contain" : ""}`}
                onClick={() => scrollToSection(item.target)}
              >
                <img src={item.image} alt="" />
                <div className="pillar-card__overlay">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span>Explore</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section conditions-section">
        <div
          className="conditions-band"
          style={{ backgroundImage: `url(${coast})` }}
        >
          <div className="conditions-band__veil" />
          <div className="container reveal" ref={conditionsRef}>
            <span className="section-eyebrow" style={{ textAlign: "center", color: "var(--color-accent)" }}>
              Who We Help
            </span>
            <h2 className="section-title" style={{ color: "#fff" }}>
              Heal and restore with focused Ayurvedic care
            </h2>
            <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.78)" }}>
              Common concerns we support through traditional therapies and herbal medicine.
            </p>
            <div className="conditions-grid">
              {CONDITIONS.map((item) => (
                <article className="condition-card" key={item.title}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials-section">
        <div className="container reveal" ref={testimonialsRef}>
          <span className="section-eyebrow" style={{ textAlign: "center" }}>
            Guest Voices
          </span>
          <h2 className="section-title">Here&apos;s what our clients say</h2>
          <p className="section-subtitle">
            Real experiences from people who found relief with Ayura Naturals.
          </p>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <blockquote className="testimonial" key={t.author}>
                <p>&ldquo;{t.quote}&rdquo;</p>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.place}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {videoOpen && (
        <Lightbox
          type="video"
          src={VIDEO_CENTER}
          alt="Ayura Naturals Medical Center"
          onClose={() => setVideoOpen(false)}
        />
      )}
    </>
  );
}
