import { useState } from "react";
import "./Contact.css";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const ref = useReveal();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const form = e.target;
    const data = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      notes: form.message.value,
      date: "Contact Form",
    };

    try {
      const res = await fetch(
        "https://x80shejby1.execute-api.ap-south-1.amazonaws.com/book-appointment",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <span className="section-eyebrow">Visit & Enquire</span>
        <h2 className="section-title">Contact us</h2>
        <p className="section-subtitle">
          We are here to guide you on your natural healing journey.
        </p>

        <div className="contact-layout reveal" ref={ref}>
          <div className="contact-details">
            <h3>Ayurvedic Medical Center</h3>
            <p className="contact-details__intro">
              Reach out for consultations, treatments, and product inquiries.
            </p>

            <div className="contact-detail">
              <span>Location</span>
              <a
                href="https://share.google/jhcQZbqwZk98o71jV"
                target="_blank"
                rel="noreferrer"
              >
                View on Google Maps
              </a>
            </div>

            <div className="contact-detail">
              <span>Phone / WhatsApp</span>
              <a href="https://wa.me/94712137626" target="_blank" rel="noreferrer">
                +94 71 213 7626
              </a>
            </div>

            <div className="contact-detail">
              <span>Email</span>
              <a href="mailto:nadunovitigala@gmail.com">
                nadunovitigala@gmail.com
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="Your name"
              required
            />
            <input
              className="form-input"
              type="email"
              name="email"
              placeholder="Your email"
              required
            />
            <input
              className="form-input"
              type="tel"
              name="phone"
              placeholder="Your phone number"
              required
            />
            <textarea
              className="form-textarea"
              name="message"
              placeholder="Your message"
              rows="5"
              required
            />
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <p className="form-status success">
                Thank you! Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="form-status error">
                Failed to send. Please try again or call us directly.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
