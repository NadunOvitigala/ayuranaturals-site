import { useState } from "react";
import "./Treatments.css";
import gallery2 from "../assets/images/gallery2.jpeg";
import gallery3 from "../assets/images/gallery3.jpeg";
import gallery5 from "../assets/images/gallery5.jpeg";
import treatmentImg from "../assets/images/threatment3.jpeg";
import { useReveal } from "../hooks/useReveal";

const TREATMENTS = [
  {
    title: "Abhyanga Massage",
    desc: "Warm herbal oil therapy for arthritis, joint pain, paralysis support, and sciatica.",
    image: treatmentImg,
  },
  {
    title: "Herbal Steam Therapy",
    desc: "Gentle detoxification for stiffness, joint discomfort, and skin purification.",
    image: gallery5,
  },
  {
    title: "Kati Basti",
    desc: "Focused lower-back oil pooling for disc issues, muscle tension, and chronic pain.",
    image: gallery2,
  },
  {
    title: "Personalized Healing Plan",
    desc: "A full assessment of Prakriti and Vikriti with a tailored course of therapies.",
    image: gallery3,
  },
];

export default function Treatments() {
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const listRef = useReveal();
  const formRef = useReveal();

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
          <span className="section-eyebrow">Therapies</span>
          <h2 className="section-title">Ayurvedic treatments</h2>
          <p className="section-subtitle">
            Traditional therapies for holistic healing of body, mind, and spirit.
          </p>

          <div className="treatment-list reveal" ref={listRef}>
            {TREATMENTS.map((t, index) => (
              <article className="treatment-row" key={t.title}>
                <div className="treatment-row__media">
                  <img src={t.image} alt={t.title} loading="lazy" />
                </div>
                <div className="treatment-row__body">
                  <span className="treatment-row__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="appointment" className="section appointment-section">
        <div className="container">
          <div className="appointment-panel reveal" ref={formRef}>
            <div className="appointment-panel__copy">
              <span className="section-eyebrow" style={{ textAlign: "left" }}>
                Appointments
              </span>
              <h2>Begin your healing journey</h2>
              <p>
                Share a few details and our team will confirm a suitable time
                for consultation or treatment.
              </p>
            </div>

            <form className="appointment-form" onSubmit={handleSubmit}>
              <input
                className="form-input"
                type="text"
                name="name"
                placeholder="Full name"
                required
              />
              <input
                className="form-input"
                type="email"
                name="email"
                placeholder="Email address"
                required
              />
              <input
                className="form-input"
                type="tel"
                name="phone"
                placeholder="Phone number"
                required
              />
              <input className="form-input" type="date" name="date" required />
              <textarea
                className="form-textarea"
                name="notes"
                placeholder="Tell us briefly about your concern (optional)"
                rows="4"
              />
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                {submitting ? "Submitting..." : "Request Appointment"}
              </button>
            </form>

            {status === "success" && (
              <p className="form-status success">
                Appointment request submitted. We will contact you soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-status error">
                Failed to submit. Please try again or call us directly.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
