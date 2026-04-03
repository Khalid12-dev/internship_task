import React from "react";
import "./Navbar.css";
import { FaBars, FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="navbar">

      {/* LEFT MENU */}
      <div className="nav-left">
        <span><FaBars /> All category</span>
        <a href="#">Hot offers</a>
        <a href="#">Gift boxes</a>
        <a href="#">Projects</a>
        <a href="#">Menu item</a>
        <span>Help <FaChevronDown /></span>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        <span>English, USD <FaChevronDown /></span>
        <span>Ship to 🇩🇪 <FaChevronDown /></span>
      </div>

    </div>
  );
};

export default Navbar;