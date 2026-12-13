import { useState } from "react";
import Lightbox from "../components/Lightbox";
import "./Gallery.css";
import { useReveal } from "../hooks/useReveal";

import gallery1 from "../assets/images/gallery1.jpeg";
import gallery2 from "../assets/images/gallery2.jpeg";
import gallery3 from "../assets/images/gallery3.jpeg";
import gallery4 from "../assets/images/gallery4.jpeg";
import gallery5 from "../assets/images/gallery5.jpeg";
import gallery6 from "../assets/images/gallery6.jpeg";
import gallery7 from "../assets/images/gallery7.jpeg";
import hairOil from "../assets/images/hair-oil.jpg";
import soap from "../assets/images/soap.jpg";

const VIDEO_BASE = "https://dc7vbvkz9xywh.cloudfront.net/videos";

const GALLERY_ITEMS = [
  { src: gallery5, alt: "Ayura Naturals treatment room" },
  { src: gallery1, alt: "Treatment beds prepared for therapy" },
  { src: gallery2, alt: "Herbal preparation table" },
  { src: gallery7, alt: "Rolled towels and flowers in the treatment room" },
  { src: gallery4, alt: "Traditional oil lamp and flowers" },
  { src: gallery3, alt: "Buddha statue with an oil lamp" },
  { src: gallery6, alt: "Ayura Naturals clinic sign at night" },
  { src: hairOil, alt: "Keshvardhini herbal hair growth oil" },
  { src: soap, alt: "Natural herbal soap" },
];

const VIDEO_ITEMS = [
  { src: `${VIDEO_BASE}/medical-center.mp4`, title: "Medical Center" },
  { src: `${VIDEO_BASE}/arthritis.mp4`, title: "Arthritis Treatment" },
  { src: `${VIDEO_BASE}/sciatica.mp4`, title: "Sciatica Care" },
  { src: `${VIDEO_BASE}/migraine.mp4`, title: "Migraine Relief" },
  { src: `${VIDEO_BASE}/haril-oil-v2.mp4`, title: "Hair Oil" },
  { src: `${VIDEO_BASE}/soap-video.mp4`, title: "Natural Soap" },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const photosRef = useReveal();
  const videosRef = useReveal();

  return (
    <>
      <section id="gallery" className="section gallery-section">
        <div className="container">
          <span className="section-eyebrow" style={{ textAlign: "center" }}>
            Inside Ayura
          </span>
          <h2 className="section-title">Our gallery</h2>
          <p className="section-subtitle">
            Step inside our calming Ayurvedic center — where tradition meets tranquility.
          </p>

          <div className="gallery-block reveal" ref={photosRef}>
            <h3 className="gallery-block__title">Photos</h3>
            <div className="gallery-grid">
              {GALLERY_ITEMS.map((item) => (
                <button
                  type="button"
                  className="gallery-item"
                  key={item.alt}
                  onClick={() =>
                    setLightbox({ type: "image", src: item.src, alt: item.alt })
                  }
                  aria-label={`View ${item.alt}`}
                >
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <span className="gallery-item__hint">View</span>
                </button>
              ))}
            </div>
          </div>

          <div className="video-gallery reveal" ref={videosRef}>
            <h3 className="video-gallery__title">Videos</h3>
            <p className="video-gallery__subtitle">
              Watch our treatments, products, and medical center.
            </p>
            <div className="video-grid">
              {VIDEO_ITEMS.map((item) => (
                <button
                  type="button"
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
                  <span className="video-card__frame">
                    <video
                      muted
                      playsInline
                      preload="metadata"
                      src={`${item.src}#t=1`}
                    />
                    <span className="video-card__play" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                  <span className="video-card__label">{item.title}</span>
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
