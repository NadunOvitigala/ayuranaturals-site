import "./Home.css";
import heroBg from "../assets/images/Home.jpeg";
import gallery1 from "../assets/images/gallery1.jpeg";
import { scrollToSection } from "../utils/scrollTo";
import { useReveal } from "../hooks/useReveal";

const CONDITIONS = [
  "Arthritis & Joint Pain",
  "Sciatica",
  "Migraine",
  "Paralysis Recovery",
  "Back & Disc Pain",
  "Skin Concerns",
];

export default function Home() {
  const introRef = useReveal();
  const conditionsRef = useReveal();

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
          <p className="hero__brand fade-up">Ayura Naturals</p>
          <h1 className="fade-up-delay">Natural healing for body and mind</h1>
          <p className="hero__lead fade-up-delay">
            An authentic Ayurvedic medical center in Sri Lanka — traditional
            therapies, herbal medicines, and calm, personalized care.
          </p>
          <div className="hero__actions fade-up-delay">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection("appointment")}
            >
              Book a Treatment
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollToSection("gallery")}
            >
              Explore the Center
            </button>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container intro-layout reveal" ref={introRef}>
          <div className="intro-layout__copy">
            <span className="section-eyebrow" style={{ textAlign: "left" }}>
              Our Approach
            </span>
            <h2>Rooted in Ayurveda. Guided by nature.</h2>
            <p>
              We treat the cause, not only the symptom. Every plan is shaped
              around your constitution, lifestyle, and the balance your body
              needs to restore.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection("about")}
            >
              Our Story
            </button>
          </div>
          <div className="intro-layout__image">
            <img src={gallery1} alt="Ayura Naturals treatment room" />
          </div>
        </div>
      </section>

      <section className="section conditions-section">
        <div className="container reveal" ref={conditionsRef}>
          <span className="section-eyebrow">Who We Help</span>
          <h2 className="section-title">Conditions we commonly treat</h2>
          <p className="section-subtitle">
            Focused Ayurvedic care for lasting relief and restored mobility.
          </p>
          <ul className="conditions-list">
            {CONDITIONS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
