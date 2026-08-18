import "./Products.css";
import hairOil from "../assets/images/hair-oil.png";
import soap from "../assets/images/soap.jpg";

const PRODUCTS = [
  {
    image: hairOil,
    alt: "Ayura Naturals Keshvardhini Herbal Hair Growth Oil",
    title: "Keshvardhini Herbal Hair Growth Oil",
    desc: "ආයුර්වේද ශාක සාර හා පිරිසිදු පොල්තෙල් යොදා නිපදවා ඇත.",
    benefits: [
      "හිස්කෙස් ගැලවී යාම පාලනය කරයි",
      "අකලට හිසකෙස් පැසීම අඩු කරයි",
      "ඉස්හොරි ඇතිවීම පාලනය කරයි",
      "හිස්කබලේ වියලි ස්වාභාවය නැති කරයි",
    ],
  },
  {
    image: soap,
    alt: "Ayura Naturals Face & Body Soap",
    title: "Face & Body Soap",
    desc: "ආයුරා නැචුරල්ස් විසින් හදුන්වාදෙන Face and Body Soap",
    benefits: [
      "සම ආශ්‍රිත කැසීම් සඳහා",
      "හමේ රෝග පාලනයට",
      "කුරුලෑ හා ලප කැලැල් අඩු කරයි",
      "100% ස්වාභාවික අමුද්‍රව්‍ය",
    ],
  },
];

export default function Products() {
  return (
    <section id="products" className="section products-section">
      <div className="container">
        <h2 className="section-title">Our Natural Products</h2>
        <p className="section-subtitle">
          Crafted with authentic Ayurvedic wisdom and 100% natural ingredients.
        </p>
        <div className="products-grid">
          {PRODUCTS.map((p) => (
            <div className="product-card card" key={p.title}>
              <div className="product-card__image">
                <img src={p.image} alt={p.alt} />
              </div>
              <div className="product-card__body">
                <h3>{p.title}</h3>
                <p className="product-card__desc">{p.desc}</p>
                <ul className="product-card__benefits">
                  {p.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <a
                  href="https://wa.me/94712137626"
                  target="_blank"
                  rel="noreferrer"
                  className="product-card__whatsapp"
                >
                  Order via WhatsApp: <strong>071 213 7626</strong>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
