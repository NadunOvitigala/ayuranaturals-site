import { useEffect } from "react";
import "./Lightbox.css";

export default function Lightbox({ type = "image", src, image, alt, onClose }) {
  const mediaSrc = src || image;

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
      <button className="lightbox__close" onClick={onClose} aria-label="Close">
        &times;
      </button>
      <div
        className={`lightbox__content ${
          type === "video" ? "lightbox__content--video" : ""
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {type === "video" ? (
          <video
            className="lightbox__video"
            src={mediaSrc}
            controls
            autoPlay
            playsInline
          >
            Your browser does not support the video tag.
          </video>
        ) : (
          <img src={mediaSrc} alt={alt || ""} />
        )}
        {alt && <p className="lightbox__caption">{alt}</p>}
      </div>
    </div>
  );
}
