import "./Home.css";
import logo from "../assets/images/logo.png";
import heroBg from "../assets/images/Home.jpeg";

export default function Home() {
  return (
    <>
      {/* HERO (Parallax Background) */}
      <section
        className="hero parallax"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(255, 255, 255, 0.88),
              rgba(255, 255, 255, 0.88)
            ),
            url(${heroBg})
          `,
        }}
      >
        <div className="hero-content fade-up">
          <img src={logo} alt="Ayura Naturals Logo" className="hero-logo" />

          <h1>Ayura Naturals</h1>

          <p className="hero-tagline">
            Authentic Ayurvedic Medical Center <br />
            & Natural Products
          </p>

          <div className="hero-actions">
            <a href="/treatments" className="btn btn-primary">
              Book Treatment
            </a>
            <a href="/products" className="btn btn-secondary">
              View Products
            </a>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-us">
        <h2 className="section-title fade-up">Why Choose Ayura Naturals</h2>

        <div className="why-grid">
          <div className="why-card fade-up">
            🌿
            <h3>Authentic Ayurveda</h3>
            <p>Traditional treatments based on ancient Ayurvedic principles.</p>
          </div>

          <div className="why-card fade-up">
            🧘
            <h3>Personalized Care</h3>
            <p>Every treatment is customized to your body and lifestyle.</p>
          </div>

          <div className="why-card fade-up">
            🏥
            <h3>Natural Medicines</h3>
            <p>Pure herbal oils and medicines prepared with care.</p>
          </div>

          <div className="why-card fade-up">
            ⭐
            <h3>Trusted by Clients</h3>
            <p>High satisfaction and long-term healing results.</p>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2 className="section-title fade-up">What Our Clients Say</h2>

        <div className="testimonial-slider">
          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              “Excellent treatments and very calming environment. Highly
              recommended.”
            </p>
            <span>- Saman P.</span>
          </div>

          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              “My back pain reduced significantly after Kati Basti therapy.”
            </p>
            <span>- Nadeesha K.</span>
          </div>

          <div className="testimonial-card">
            ⭐⭐⭐⭐⭐
            <p>
              “Very professional and authentic Ayurvedic care.”
            </p>
            <span>- Tharindu R.</span>
          </div>
        </div>
      </section>

      {/* WHATSAPP FLOAT BUTTON */}
      <a
        href="https://wa.me/94712137626"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
      >
        💬
      </a>
    </>
  );
}
