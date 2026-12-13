import "./Products.css";
import hairOil from "../assets/images/hair-oil.jpg";
import soap from "../assets/images/soap.jpg";
import temple from "../assets/images/atmosphere/srilanka-temple.jpg";
import { useReveal } from "../hooks/useReveal";

const PRODUCTS = [
  {
    image: hairOil,
    alt: "Ayura Naturals Keshvardhini Herbal Hair Growth Oil",
    title: "Keshvardhini Herbal Hair Growth Oil",
    desc: "Prepared with Ayurvedic herbal extracts and pure coconut oil to nourish the scalp and support healthy hair.",
    benefits: [
      "Helps reduce hair fall",
      "Supports against premature greying",
      "Calms scalp irritation",
      "Restores natural moisture",
    ],
  },
  {
    image: soap,
    alt: "Ayura Naturals Face & Body Soap",
    title: "Face & Body Soap",
    desc: "A gentle, 100% natural soap crafted for everyday cleansing and skin comfort.",
    benefits: [
      "Soothes itchiness",
      "Supports clearer skin",
      "Helps fade blemish marks",
      "Made with natural ingredients",
    ],
  },
];

export default function Products() {
  const ref = useReveal();

  return (
    <section
      id="products"
      className="section products-section"
      style={{ "--products-accent": `url(${temple})` }}
    >
      <div className="container">
        <span className="section-eyebrow" style={{ textAlign: "center" }}>
          Natural Care
        </span>
        <h2 className="section-title">Our natural products</h2>
        <p className="section-subtitle">
          Crafted with authentic Ayurvedic wisdom and pure ingredients from nature.
        </p>

        <div className="products-stack reveal" ref={ref}>
          {PRODUCTS.map((p, index) => (
            <article
              className={`product-feature ${
                index % 2 === 1 ? "product-feature--reverse" : ""
              }`}
              key={p.title}
            >
              <div className="product-feature__media">
                <img src={p.image} alt={p.alt} loading="lazy" />
              </div>
              <div className="product-feature__body">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <ul>
                  {p.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/94712137626"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Order on WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
