import { useState } from "react";
import "./Treatments.css";
import treatmentImg from "../assets/images/threatment3.jpeg";

const TREATMENTS = [
  {
    title: "Abhyanga — Massage Therapy",
    desc: "Perfect for arthritis, joint pain, paralysis, and sciatica.",
    tag: "Massage",
  },
  {
    title: "Herbal Steam Therapy",
    desc: "Perfect for joint pain, stiffness, detox, and skin purification.",
    tag: "Detox",
  },
  {
    title: "Kati Basti",
    desc: "Perfect for back pain, disc issues, and muscle stiffness.",
    tag: "Pain Relief",
  },
  {
    title: "Personalized Healing Journey",
    desc: "Customized Ayurvedic treatment plans based on your Prakriti and Vikriti.",
    tag: "Custom",
  },
];

export default function Treatments() {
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
      date: form.date.value,
      notes: form.notes.value,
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
    <>
      <section id="treatments" className="section treatments-section">
        <div className="container">
          <h2 className="section-title">Ayurvedic Treatments</h2>
          <p className="section-subtitle">
            Authentic Ayurvedic treatments focused on holistic healing of body, mind, and soul.
          </p>
          <div className="treatment-grid">
            {TREATMENTS.map((t) => (
              <div className="treatment-card card" key={t.title}>
                <div className="treatment-card__image">
                  <img src={treatmentImg} alt={t.title} />
                  <span className="treatment-card__tag">{t.tag}</span>
                </div>
                <div className="treatment-card__body">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="appointment" className="section appointment-section">
        <div className="container">
          <div className="appointment-box">
            <h2>Book an Appointment</h2>
            <p className="appointment-box__subtitle">
              Fill in your details and we&apos;ll get back to you shortly.
            </p>

            <form className="appointment-form" onSubmit={handleSubmit}>
              <input className="form-input" type="text" name="name" placeholder="Full Name" required />
              <input className="form-input" type="email" name="email" placeholder="Email Address" required />
              <input className="form-input" type="tel" name="phone" placeholder="Phone Number" required />
              <input className="form-input" type="date" name="date" required />
              <textarea className="form-textarea" name="notes" placeholder="Additional Notes (optional)" rows="4" />
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Appointment"}
              </button>
            </form>

            {status === "success" && (
              <p className="form-status success">Appointment request submitted. We will contact you soon.</p>
            )}
            {status === "error" && (
              <p className="form-status error">Failed to submit. Please try again or call us directly.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
