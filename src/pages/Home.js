import "./Home.css";
import logo from "../assets/images/logo.png";
import heroBg from "../assets/images/Home.jpeg";

export default function Home() {
  const whyChooseUs = [
    {
      icon: "🌿",
      title: "Authentic Ayurveda",
      description:
        "Traditional treatments based on ancient Ayurvedic principles.",
    },
    {
      icon: "🧘",
      title: "Personalized Care",
      description: "Every treatment is customized to your body and lifestyle.",
    },
    {
      icon: "🏥",
      title: "Natural Medicines",
      description: "Pure herbal oils and medicines prepared with care.",
    },
    {
      icon: "⭐",
      title: "Trusted by Clients",
      description: "High satisfaction and long-term healing results.",
    },
  ];

  const whatOurClientsSay = [
    {
      rating: "⭐⭐⭐⭐⭐",
      feedback:
        "Excellent treatments and very calming environment. Highly recommended.",
      name: "Saman P.",
    },
    {
      rating: "⭐⭐⭐⭐⭐",
      feedback: "My back pain reduced significantly after Kati Basti therapy.",
      name: "Nadeesha K.",
    },
    {
      rating: "⭐⭐⭐⭐⭐",
      feedback: "Very professional and authentic Ayurvedic care.",
      name: "Tharindu R.",
    },
  ];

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
            Authentic Ayurvedic Medical Center <br />& Natural Products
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
          {whyChooseUs.map((item, index) => (
            <div key={index} className="why-card fade-up">
              {item.icon}
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2 className="section-title fade-up">What Our Clients Say</h2>

        <div className="testimonial-slider">
          {whatOurClientsSay.map((item, index) => (
            <div key={index} className="testimonial-card">
              {item.rating}
              <p>{item.feedback}</p>
              <span>- {item.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* WHATSAPP FLOAT BUTTON */}
      <a
        href="https://wa.me/94712137626"
        target="_blank"
        rel="noreferrer"
        className="whatsapp-float"
        title="Chat on WhatsApp"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2C6.48 2 2 6.48 2 12c0 1.54.36 3 .97 4.29L2 22l6.29-.97C9.95 21.63 10.88 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.41 0-2.73-.36-3.88-.99l-.28-.15-2.89.44.44-2.89-.15-.27C4.36 14.73 4 13.41 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm3.87-8.03c-.21-.1-1.25-.61-1.45-.68-.2-.07-.35-.11-.5.11-.15.21-.58.68-.71.82-.13.15-.26.17-.47.05-.21-.1-.9-.33-1.71-.95-.63-.56-1.06-1.26-1.18-1.46-.12-.21-.01-.32.09-.42.1-.09.21-.24.32-.36.1-.13.13-.21.2-.36.07-.15.04-.28-.02-.39-.07-.11-.5-1.2-.68-1.64-.18-.43-.36-.37-.5-.38h-.43c-.15 0-.39.06-.59.28-.21.23-.8.78-.8 1.91 0 1.13.82 2.21.93 2.36.12.15 1.68 2.56 4.07 3.59.57.24 1.01.38 1.35.49.57.18 1.09.15 1.5.09.46-.07 1.41-.58 1.61-1.13.2-.56.2-1.04.14-1.13-.06-.09-.21-.14-.43-.25z" />
        </svg>
      </a>
    </>
  );
}
