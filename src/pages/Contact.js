import { useState } from "react";
import "./Contact.css";

export default function Contact() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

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
        <h2 className="section-title">Contact Us</h2>
        <p className="section-subtitle">
          We are here to guide you on your natural healing journey.
        </p>

        <div className="contact-grid">
          <div className="contact-info card">
            <h3>Get in Touch</h3>
            <p className="contact-info__subtitle">Ayurvedic Medical Center</p>

            <div className="contact-info__item">
              <strong>Location</strong>
              <a
                href="https://share.google/jhcQZbqwZk98o71jV"
                target="_blank"
                rel="noreferrer"
              >
                View on Google Maps
              </a>
            </div>

            <div className="contact-info__item">
              <strong>Phone / WhatsApp</strong>
              <a href="https://wa.me/94712137626" target="_blank" rel="noreferrer">
                +94 71 213 7626
              </a>
            </div>

            <div className="contact-info__item">
              <strong>Email</strong>
              <a href="mailto:nadunovitigala@gmail.com">
                nadunovitigala@gmail.com
              </a>
            </div>

            <p className="contact-info__note">
              Available for consultations, treatments, and product inquiries.
            </p>
          </div>

          <div className="contact-form card">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input className="form-input" type="text" name="name" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <input className="form-input" type="email" name="email" placeholder="Your Email" required />
              </div>
              <div className="form-group">
                <input className="form-input" type="tel" name="phone" placeholder="Your Phone Number" required />
              </div>
              <div className="form-group">
                <textarea className="form-textarea" name="message" placeholder="Your Message" rows="5" required />
              </div>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message"}
              </button>
            </form>

            {status === "success" && (
              <p className="form-status success">Thank you! Your message has been sent.</p>
            )}
            {status === "error" && (
              <p className="form-status error">Failed to send. Please try again or call us directly.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
