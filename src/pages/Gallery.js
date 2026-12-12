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

const VIDEO_BASE = "https://dc7vbvkz9xywh.cloudfront.net/videos";

const GALLERY_ITEMS = [
  { src: gallery1, alt: "Ayurvedic treatment room with massage table" },
  { src: gallery2, alt: "Ayura Naturals clinic interior" },
  { src: gallery3, alt: "Healing space with natural decor" },
  { src: gallery4, alt: "Ayurvedic wellness setup with Buddha statue" },
  { src: gallery5, alt: "Treatment room with green linens" },
  { src: gallery6, alt: "Serene meditation and therapy corner" },
  { src: gallery7, alt: "Ayura Naturals exterior at night" },
];

const VIDEO_ITEMS = [
  {
    src: `${VIDEO_BASE}/arthritis.mp4`,
    title: "Arthritis Treatment",
    alt: "Ayurvedic arthritis treatment video",
  },
  {
    src: `${VIDEO_BASE}/haril-oil-v2.mp4`,
    title: "Hair Oil",
    alt: "Ayura Naturals hair oil video",
  },
  {
    src: `${VIDEO_BASE}/medical-center.mp4`,
    title: "Medical Center",
    alt: "Ayura Naturals medical center video",
  },
  {
    src: `${VIDEO_BASE}/migraine.mp4`,
    title: "Migraine Relief",
    alt: "Ayurvedic migraine treatment video",
  },
  {
    src: `${VIDEO_BASE}/sciatica.mp4`,
    title: "Sciatica Care",
    alt: "Ayurvedic sciatica treatment video",
  },
  {
    src: `${VIDEO_BASE}/soap-video.mp4`,
    title: "Natural Soap",
    alt: "Ayura Naturals natural soap video",
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <>
      <section id="gallery" className="section gallery-section">
        <div className="container">
          <h2 className="section-title">Our Gallery</h2>
          <p className="section-subtitle">
            Step inside our calming Ayurvedic center — where tradition meets
            tranquility.
          </p>
          <div className="gallery-grid">
            {GALLERY_ITEMS.map((item, index) => (
              <button
                className={`gallery-item ${
                  index === 0 ? "gallery-item--featured" : ""
                }`}
                key={item.alt}
                onClick={() =>
                  setLightbox({ type: "image", src: item.src, alt: item.alt })
                }
                aria-label={`View ${item.alt}`}
              >
                <img src={item.src} alt={item.alt} loading="lazy" />
                <div className="gallery-item__overlay">
                  <span>View</span>
                </div>
              </button>
            ))}
          </div>

          <div className="video-gallery">
            <h3 className="video-gallery__title">Video Gallery</h3>
            <p className="video-gallery__subtitle">
              Watch our treatments, products, and medical center in action.
            </p>
            <div className="video-grid">
              {VIDEO_ITEMS.map((item) => (
                <button
                  className="video-card"
                  key={item.src}
                  onClick={() =>
                    setLightbox({
                      type: "video",
                      src: item.src,
                      alt: item.title,
                    })
                  }
                  aria-label={`Play ${item.title}`}
                >
                  <video
                    className="video-card__media"
                    src={`${item.src}#t=0.1`}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  />
                  <div className="video-card__overlay">
                    <span className="video-card__play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <span className="video-card__label">{item.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <Lightbox
          type={lightbox.type}
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
