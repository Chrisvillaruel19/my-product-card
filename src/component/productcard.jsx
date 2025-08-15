
import React from "react";
function ProductCard({ image, name, price, description }) {
  const handleBuy = () => {
    console.log(`You clicked Buy Now for: ${name}`);
  };

  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h2>{name}</h2>
      <p className="price">₱{price}</p>
      <p>{description}</p>
      <button onClick={handleBuy}>Buy Now</button>
    </div>
  );
}

export default ProductCard;

