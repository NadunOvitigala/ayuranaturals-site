import "./Treatments.css";
import treatmentImg1 from "../assets/images/threatment3.jpeg";
import treatmentImg2 from "../assets/images/threatment3.jpeg";
import treatmentImg3 from "../assets/images/threatment3.jpeg";
import treatmentImg4 from "../assets/images/threatment3.jpeg";

export default function Treatments() {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      name: form[0].value,
      email: form[1].value,
      phone: form[2].value,
      date: form[3].value,
      notes: form[4].value,
    };

    try {
      const res = await fetch(
        "https://x80shejby1.execute-api.ap-south-1.amazonaws.com/book-appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        }
      );

      if (res.ok) {
        alert("Appointment request submitted. We will contact you soon.");
        form.reset();
      } else {
        alert("Failed to submit appointment. Please try again.");
      }
    } catch (err) {
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="treatments-page">
      {/* HERO */}
      <section className="treatments-hero">
        <h1>Ayurvedic Treatments</h1>
        <p>
          Authentic Ayurvedic treatments focused on holistic healing of body,
          mind, and soul.
        </p>
      </section>

      {/* TREATMENT TYPES */}
      <section className="treatment-grid">
        <div className="treatment-card">
          <img src={treatmentImg1} alt="Ayurvedic Treatment 1" />
          <h3>Abhyanga - Massage Therapy</h3>
          <p>Perfect for: Arthritis, joint pain, paralysis, sciatica</p>
        </div>

        <div className="treatment-card">
          <img src={treatmentImg2} alt="Ayurvedic Treatment 2" />
          <h3>Herbal Steam Therapy</h3>
          <p>Perfect for: Joint pain, stiffness, detox, skin purification</p>
        </div>

        <div className="treatment-card">
          <img src={treatmentImg3} alt="Ayurvedic Treatment 3" />
          <h3>Kati Basti</h3>
          <p>Perfect for: Back pain, disc issues, muscle stiffness</p>
        </div>

        <div className="treatment-card">
          <img src={treatmentImg4} alt="Ayurvedic Treatment 4" />
          <h3>Personalized Healing Journey</h3>
          <p>
            Customized Ayurvedic treatment plans based on your Prakriti and
            Vikriti.
          </p>
        </div>
      </section>

      {/* APPOINTMENT FORM */}
      <section className="appointment-section">
        <h2>Book an Appointment</h2>

        <form className="appointment-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="date" required />
          <textarea placeholder="Additional Notes (optional)" rows="4" />
          <button type="submit">Submit Appointment</button>
        </form>
      </section>
    </div>
  );
}
