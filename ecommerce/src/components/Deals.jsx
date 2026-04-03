import React from "react";
import "./Deals.css";

// images (apni assets se adjust kar lena)
import watch from "../assets/watch.png";
import laptop from "../assets/laptop.png";
import camera from "../assets/camera.png";
import headphone from "../assets/headphones.png";
import mobile from "../assets/mobile.png";

const Deals = () => {
  return (
    <div className="deals-container">

      {/* LEFT */}
      <div className="deals-left">
        <h2>Deals and offers</h2>
        <p>Hygiene equipments</p>

        <div className="timer">
          <div><span>04</span><p>Days</p></div>
          <div><span>13</span><p>Hour</p></div>
          <div><span>34</span><p>Min</p></div>
          <div><span>56</span><p>Sec</p></div>
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="deals-products">

        <div className="deal-card">
          <img src={watch} alt="" />
          <p>Smart watches</p>
          <span className="discount">-25%</span>
        </div>

        <div className="deal-card">
          <img src={laptop} alt="" />
          <p>Laptops</p>
          <span className="discount">-15%</span>
        </div>

        <div className="deal-card">
          <img src={camera} alt="" />
          <p>GoPro cameras</p>
          <span className="discount">-40%</span>
        </div>

        <div className="deal-card">
          <img src={headphone} alt="" />
          <p>Headphones</p>
          <span className="discount">-25%</span>
        </div>

        <div className="deal-card">
          <img src={mobile} alt="" />
          <p>Canon cameras</p>
          <span className="discount">-25%</span>
        </div>

      </div>

    </div>
  );
};

export default Deals;