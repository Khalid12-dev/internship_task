import React from "react";
import "./ExtraServices.css";
import { FaSearch, FaBox, FaPlane, FaShieldAlt } from "react-icons/fa";

import img1 from "../assets/service1.png";
import img2 from "../assets/service2.png";
import img3 from "../assets/service3.png";
import img4 from "../assets/service4.png";

import uae from "../assets/flags/uae.png";
import aus from "../assets/flags/australia.png";
import usa from "../assets/flags/usa.png";
import russia from "../assets/flags/russia.png";
import italy from "../assets/flags/italy.png";
import denmark from "../assets/flags/denmark.png";
import france from "../assets/flags/france.png";
import china from "../assets/flags/china.png";
import uk from "../assets/flags/uk.png";

const ExtraServices = () => {
  return (
    <div className="extra-section">

      {/* ===== SERVICES ===== */}
      <h2>Our extra services</h2>

      <div className="services-grid">

        <div className="service-card">
          <img src={img1} alt="" />
          <div className="icon"><FaSearch /></div>
          <p>Source from Industry Hubs</p>
        </div>

        <div className="service-card">
          <img src={img2} alt="" />
          <div className="icon"><FaBox /></div>
          <p>Customize Your Products</p>
        </div>

        <div className="service-card">
          <img src={img3} alt="" />
          <div className="icon"><FaPlane /></div>
          <p>Fast, reliable shipping by ocean or air</p>
        </div>

        <div className="service-card">
          <img src={img4} alt="" />
          <div className="icon"><FaShieldAlt /></div>
          <p>Product monitoring and inspection</p>
        </div>

      </div>

      {/* ===== SUPPLIERS ===== */}
      <h2 className="mt">Suppliers by region</h2>

      <div className="suppliers-grid">

        <div className="supplier">
          <img src={uae} alt="" />
          <div>
            <h4>Arabic Emirates</h4>
            <p>shopname.ae</p>
          </div>
        </div>

        <div className="supplier">
          <img src={aus} alt="" />
          <div>
            <h4>Australia</h4>
            <p>shopname.ae</p>
          </div>
        </div>

        <div className="supplier">
          <img src={usa} alt="" />
          <div>
            <h4>United States</h4>
            <p>shopname.ae</p>
          </div>
        </div>

        <div className="supplier">
          <img src={russia} alt="" />
          <div>
            <h4>Russia</h4>
            <p>shopname.ru</p>
          </div>
        </div>

        <div className="supplier">
          <img src={italy} alt="" />
          <div>
            <h4>Italy</h4>
            <p>shopname.it</p>
          </div>
        </div>

        <div className="supplier">
          <img src={denmark} alt="" />
          <div>
            <h4>Denmark</h4>
            <p>denmark.com.dk</p>
          </div>
        </div>

        <div className="supplier">
          <img src={france} alt="" />
          <div>
            <h4>France</h4>
            <p>shopname.com.fr</p>
          </div>
        </div>

        <div className="supplier">
          <img src={uae} alt="" />
          <div>
            <h4>Arabic Emirates</h4>
            <p>shopname.ae</p>
          </div>
        </div>

        <div className="supplier">
          <img src={china} alt="" />
          <div>
            <h4>China</h4>
            <p>shopname.ae</p>
          </div>
        </div>

        <div className="supplier">
          <img src={uk} alt="" />
          <div>
            <h4>Great Britain</h4>
            <p>shopname.co.uk</p>
          </div>
        </div>

      </div>

    </div>
  );
};

export default ExtraServices;