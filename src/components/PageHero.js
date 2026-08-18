import "./PageHero.css";

export default function PageHero({ title, subtitle, backgroundImage, compact }) {
  const style = backgroundImage
    ? { backgroundImage: `linear-gradient(rgba(27, 67, 50, 0.72), rgba(27, 67, 50, 0.72)), url(${backgroundImage})` }
    : undefined;

  return (
    <section
      className={`page-hero ${compact ? "page-hero--compact" : ""} ${backgroundImage ? "page-hero--image" : ""}`}
      style={style}
    >
      <div className="page-hero__content container fade-up">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
