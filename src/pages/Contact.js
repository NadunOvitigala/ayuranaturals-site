import "./Contact.css";

export default function Contact() {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;

    const data = {
      name: form[0].value,
      email: form[1].value,
      phone: form[2].value,
      notes: form[3].value,
      date: "Contact Form"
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
        alert("Thank you! Your message has been sent.");
        form.reset();
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (err) {
      alert("Server error. Please try again later.");
    }
  };

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We are here to guide you on your natural healing journey.  
          Feel free to reach out to us for treatments, products, or inquiries.
        </p>
      </section>

      <section className="contact-container">
        {/* CONTACT DETAILS */}
        <div className="contact-info">
          <h2>Ayura Naturals</h2>

          <p><strong>Ayurvedic Medical Center</strong></p>

          <p>
            📍 <strong>Location:</strong><br />
            <a
              href="https://share.google/jhcQZbqwZk98o71jV"
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
            </a>
          </p>

          <p>
            📞 <strong>Phone / WhatsApp:</strong><br />
            <a href="https://wa.me/94712137626" target="_blank" rel="noreferrer">
              +94 71 213 7626
            </a>
          </p>

          <p>
            📧 <strong>Email:</strong><br />
            <a href="mailto:nadunovitigala@gmail.com">
              nadunovitigala@gmail.com
            </a>
          </p>

          <p className="contact-note">
            Available for consultations, treatments, and product inquiries.
          </p>
        </div>

        {/* CONTACT FORM */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="tel" placeholder="Your Phone Number" required />
            <textarea placeholder="Your Message" rows="5" required />

            <button type="submit">Send Message</button>
          </form>

          <p className="form-note">
            * Your message will be sent to our email.
          </p>
        </div>
      </section>
    </div>
  );
}
