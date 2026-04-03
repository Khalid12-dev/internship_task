import React from "react";
import "./RecommendedItems.css";

import item1 from "../assets/shirt.png";
import item2 from "../assets/jacket.png";
import item3 from "../assets/blazer.png";
import item4 from "../assets/wallet.png";
import item5 from "../assets/bag.png";

const RecommendedItems = () => {
  const products = [
    {
      img: item1,
      price: "$10.30",
      title: "T-shirts with multiple colors, for men",
    },
    {
      img: item2,
      price: "$10.30",
      title: "Jeans shorts for men blue color",
    },
    {
      img: item3,
      price: "$12.50",
      title: "Brown winter coat medium size",
    },
    {
      img: item4,
      price: "$34.00",
      title: "Jeans bag for travel for men",
    },
    {
      img: item5,
      price: "$99.00",
      title: "Leather wallet",
    },
  ];

  return (
    <div className="recommended">
      <h2>Recommended items</h2>

      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <div className="product-img">
              <img src={item.img} alt="product" />
            </div>

            <div className="product-info">
              <h3>{item.price}</h3>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecommendedItems;