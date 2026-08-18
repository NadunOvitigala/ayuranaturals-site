import "./About.css";
import logo from "../assets/images/logo.png";

const ABOUT_SECTIONS = [
  {
    title: "Who We Are",
    text: "Ayura Naturals is an authentic Ayurvedic Medical Center and natural wellness brand dedicated to holistic healing through time-tested Ayurvedic principles. We focus on restoring balance to the body, mind, and soul using nature's wisdom.",
  },
  {
    title: "Our Philosophy",
    text: "Ayurveda teaches that true health comes from balance. At Ayura Naturals, we treat the root cause of illness rather than symptoms. Each treatment is personalized based on individual body constitution (Prakriti) and current imbalance (Vikriti).",
  },
  {
    title: "Our Treatments",
    text: "We offer traditional Ayurvedic therapies such as Abhyanga massage, Herbal Steam Therapy, Kati Basti, and personalized treatment plans. These therapies support joint health, detoxification, pain relief, and overall rejuvenation.",
  },
  {
    title: "Natural Products",
    text: "Our herbal products, including Keshvardhini Hair Growth Oil and Face & Body Soap, are made using 100% natural ingredients and traditional preparation methods to ensure purity, safety, and effectiveness.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Ayura Naturals</h2>
        <p className="section-subtitle">
          Rooted in Ayurveda. Guided by Nature. Dedicated to Healing.
        </p>

        <div className="about-intro">
          <img src={logo} alt="Ayura Naturals Logo" className="about-intro__logo" />
          <p>
            We believe in the power of nature to heal. Our center combines ancient
            Ayurvedic knowledge with a warm, welcoming environment for every visitor.
          </p>
        </div>

        <div className="about-grid">
          {ABOUT_SECTIONS.map((s, i) => (
            <div className="about-card card" key={s.title}>
              <span className="about-card__number">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
