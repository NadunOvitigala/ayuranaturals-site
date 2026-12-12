import "./About.css";
import logo from "../assets/images/logo.png";
import gallery6 from "../assets/images/gallery6.jpeg";
import lotus from "../assets/images/atmosphere/lotus-wellness.jpg";
import { useReveal } from "../hooks/useReveal";

export default function About() {
  const ref = useReveal();

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-layout reveal" ref={ref}>
          <div className="about-layout__media">
            <img src={gallery6} alt="Peaceful therapy space at Ayura Naturals" />
            <img
              className="about-layout__inset"
              src={lotus}
              alt="Mindful wellness atmosphere"
            />
            <div className="about-layout__badge">
              <img src={logo} alt="" />
            </div>
          </div>

          <div className="about-layout__copy">
            <span className="section-eyebrow">About Ayura Naturals</span>
            <h2>A reimagining of long-standing Ayurvedic tradition</h2>
            <p className="about-lead">
              Ayura Naturals is an authentic Ayurvedic medical center and natural
              wellness brand in Sri Lanka, dedicated to holistic healing through
              time-tested principles.
            </p>
            <p>
              We treat the root cause of imbalance rather than symptoms alone.
              Each plan is guided by your constitution (Prakriti) and present
              condition (Vikriti), using traditional therapies and carefully
              prepared herbal products.
            </p>
            <p>
              From Abhyanga and Kati Basti to herbal oils and natural soap, every
              offering is prepared with care — for purity, safety, and lasting
              results.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
