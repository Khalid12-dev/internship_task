import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import appStore from "../assets/Group.png";
import googlePlay from "../assets/market-button.png";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Left Brand */}
        <div className="footer-brand">
          <h2>🛍️ Brand</h2>
          <p>
            Best information about the company goes here but now lorem ipsum is
          </p>

          <div className="social-icons">
  <span><FaFacebookF /></span>
  <span><FaTwitter /></span>
  <span><FaLinkedinIn /></span>
  <span><FaInstagram /></span>
  <span><FaYoutube /></span>
</div>
        </div>

        {/* Columns */}
        <div className="footer-columns">

          <div>
            <h4>About</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div>
            <h4>Partnership</h4>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
          </div>

          <div>
            <h4>Information</h4>
            <a href="#">Help Center</a>
            <a href="#">Money Refund</a>
            <a href="#">Shipping</a>
            <a href="#">Contact us</a>
          </div>

          <div>
            <h4>For users</h4>
            <a href="#">Login</a>
            <a href="#">Register</a>
            <a href="#">Settings</a>
            <a href="#">My Orders</a>
          </div>

          <div>
  <h4>Get app</h4>
  <img src={appStore} alt="appstore" />
  <img src={googlePlay} alt="googleplay" />
</div>

        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2023 Ecommerce.</p>
        <span>English ⌄</span>
      </div>
    </footer>
  );
};

export default Footer;