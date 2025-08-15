import React from "react";
import ProductCard from "./component/productcard";

function App() {
  const products = [
    {
      id: 1,
      image: "mouse.webp",
      name: "Gaming Mouse",
      price: 29,
      description: "High precision RGB gaming mouse."
    },
    {
      id: 2,
      image: "keyboard.jpg",
      name: "Mechanical Keyboard",
      price: 69,
      description: "Blue switch mechanical keyboard."
    },
    {
      id: 3,
      image: "stand.jpg",
      name: "Laptop Stand",
      price: 19,
      description: "Ergonomic aluminum laptop stand."
    },
    {
      id: 4,
      image: "usbhub.webp",
      name: "USB Hub",
      price: 14,
      description: "4-port USB 3.0 hub."
    },
    {
      id: 5,
      image: "headphone.jpg",
      name: "Wireless Headphones",
      price: 49,
      description: "Over-ear noise-cancelling headphones."
    },
    {
      id: 6,
      image: "smartwatch.webp",
      name: "Smartwatch",
      price: 99,
      description: "Track your fitness and notifications."
    }
  ];

  return (
    <div className="product-list">
      {products.map(product => (
        < ProductCard
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
          description={product.description}
        />
      ))}
    </div>
  );
}
export default App;
