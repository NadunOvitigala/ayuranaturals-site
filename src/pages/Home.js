import { useState } from "react";
import "./Home.css";
import heroBg from "../assets/images/Home.jpeg";
import gallery1 from "../assets/images/gallery1.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery7 from "../assets/images/gallery7.jpeg";
import hairOil from "../assets/images/hair-oil.jpg";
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
      "Highly recommended Ayurvedic treatment center! I had a really good experience here. The staff are very friendly, supportive, and well trained. They explain everything clearly and make sure you feel comfortable throughout the treatment. The place is clean, calm, and well maintained, which creates a relaxing healing environment. I felt better step by step after the treatment and I’m truly satisfied with the service. Thank you for the great care — definitely recommended!",
    author: "Pumuditha Perera",
    place: "Google review",
  },
  {
    quote:
      "I had a wonderful experience at this Ayurvedic Medical Center. From the moment I walked in, the atmosphere felt calm, clean, and welcoming. The doctor is highly knowledgeable and takes the time to understand your concerns thoroughly before recommending treatment.",
    author: "Eshanka Jayasundara",
    place: "Google review",
  },
  {
    quote:
      "Best treatments I ever had. The doctor was so professional and knowledgeable. She cured my back pain that I had been suffering for 3 years. This is the best place if you are searching for a modern, professional quality treatment. Thank you so much, Ayura Naturals.",
    author: "Mithun Ovitigala",
    place: "Google review",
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
            <span>Experience authentic Ayurveda</span>
            <span>at a trusted medical center</span>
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
            Rated 5.0 from 6 Google reviews.
          </p>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <blockquote className="testimonial" key={t.author}>
                <p>&ldquo;{t.quote}&rdquo;</p>
                {t.translation && (
                  <p className="testimonial__translation">{t.translation}</p>
                )}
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
