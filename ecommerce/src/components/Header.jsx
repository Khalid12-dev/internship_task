import React from "react";
import "./Header.css";
import { FaUser, FaEnvelope, FaHeart, FaShoppingCart } from "react-icons/fa";

const Header = () => {
  return (
    <div className="header">

      {/* LOGO */}
      <div className="logo">
        <span className="logo-icon">🛍️</span>
        <h2>Brand</h2>
      </div>

      {/* SEARCH */}
      <div className="search-bar">
        <input type="text" placeholder="Search" />

        <select>
          <option>All category</option>
          <option>Electronics</option>
          <option>Clothes</option>
        </select>

        <button>Search</button>
      </div>

      {/* ICONS */}
      <div className="header-icons">
        <div>
          <FaUser />
          <span>Profile</span>
        </div>

        <div>
          <FaEnvelope />
          <span>Message</span>
        </div>

        <div>
          <FaHeart />
          <span>Orders</span>
        </div>

        <div>
          <FaShoppingCart />
          <span>My cart</span>
        </div>
      </div>

    </div>
  );
};

export default Header;