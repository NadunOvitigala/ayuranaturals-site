import { useState } from "react";
import Lightbox from "../components/Lightbox";
import "./Gallery.css";

import gallery1 from "../assets/images/gallery1.jpeg";
import gallery2 from "../assets/images/gallery2.jpeg";
import gallery3 from "../assets/images/gallery3.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery5 from "../assets/images/gallery5.jpeg";
import gallery6 from "../assets/images/gallery6.jpeg";
import gallery7 from "../assets/images/gallery7.jpeg";

const GALLERY_ITEMS = [
  { src: gallery1, alt: "Ayurvedic treatment room with massage table" },
  { src: gallery2, alt: "Ayura Naturals clinic interior" },
  { src: gallery3, alt: "Healing space with natural decor" },
  { src: gallery4, alt: "Ayurvedic wellness setup with Buddha statue" },
  { src: gallery5, alt: "Treatment room with green linens" },
  { src: gallery6, alt: "Serene meditation and therapy corner" },
  { src: gallery7, alt: "Ayura Naturals exterior at night" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <section id="gallery" className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle">
            Step inside our calming Ayurvedic center — where tradition meets tranquility.
          </p>
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                className={`gallery-item ${index === 0 ? "gallery-item--featured" : ""}`}
                key={item.alt}
                onClick={() => setLightbox(item)}
                aria-label={`View ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <div className="gallery-item__overlay">
                  <span>View</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          image={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
