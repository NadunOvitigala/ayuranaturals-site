import "./About.css";
import logo from "../assets/images/logo.png";
import gallery6 from "../assets/images/gallery6.jpeg";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-layout reveal" ref={ref}>
          <div className="about-layout__media">
            <img src={gallery6} alt="Peaceful therapy space at Ayura Naturals" />
            <div className="about-layout__badge">
              <img src={logo} alt="" />
            </div>
          </div>

          <div className="about-layout__copy">
            <span className="section-eyebrow" style={{ textAlign: "left" }}>
              About Us
            </span>
            <h2>Ayura Naturals</h2>
            <p className="about-lead">
              An authentic Ayurvedic medical center and natural wellness brand
              dedicated to holistic healing through time-tested principles.
            </p>
            <p>
              We believe true health comes from balance. Treatments address the
              root cause of imbalance, guided by each person’s constitution
              (Prakriti) and present condition (Vikriti).
            </p>
            <p>
              From traditional therapies to herbal oils and natural soap, every
              offering is prepared with care — for purity, safety, and lasting
              results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
