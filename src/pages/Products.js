import "./Products.css";
import hairOil from "../assets/images/hair-oil.png";
import soap from "../assets/images/soap.jpg";

export default function Products() {
  const products = [
    {
      img: hairOil,
      name: "Keshvardhini Herbal Hair Growth Oil",
      brand: "Ayura Naturals",
      description: "ආයුර්වේද ශාක සාර හා පිරිසිදු පොල්තෙල් යොදා නිපදවා ඇත.",
      benefits: [
        "හිස්කෙස් ගැලවී යාම පාලනය කරයි",
        "අකලට හිසකෙස් පැසීම අඩු කරයි",
        "ඉස්හොරි ඇතිවීම පාලනය කරයි",
        "හිස්කබලේ වියලි ස්වාභාවය නැති කරයි",
      ],
      whatsapp: "071 213 7626",
    },
    {
      img: soap,
      name: "Face & Body Soap",
      brand: "Ayura Naturals",
      description: "ආයුරා නැචුරල්ස් විසින් හදුන්වාදෙන Face and Body Soap",
      benefits: [
        "සම ආශ්‍රිත කැසීම් සඳහා",
        "හමේ රෝග පාලනයට",
        "කුරුලෑ හා ලප කැලැල් අඩු කරයි",
        "100% ස්වාභාවික අමුද්‍රව්‍ය",
      ],
      whatsapp: "071 213 7626",
    },
  ];

  return (
    <div className="products-page">
      <h1 className="products-title">Our Natural Products</h1>
      <p className="products-subtitle">
        Crafted with authentic Ayurvedic wisdom and 100% natural ingredients
      </p>

      <div className="products-grid">
        {/* Hair Oil */}
        {products.map((product, index) => (
          <div key={index} className="product-card">
            <img src={product.img} alt={product.name} />
            <h3>{product.name}</h3>
            <h4>{product.brand}</h4>
            <p className="product-desc">{product.description}</p>

            <ul>
              {product.benefits.map((benefit, bIndex) => (
                <li key={bIndex}>{benefit}</li>
              ))}
            </ul>

            <p className="whatsapp-info">
              More information on WhatsApp: <strong>{product.whatsapp}</strong>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
