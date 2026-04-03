import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-container">

      {/* LEFT CATEGORY */}
      <div className="hero-left">
        <a className="active">Automobiles</a>
        <a>Clothes and wear</a>
        <a>Home interiors</a>
        <a>Computer and tech</a>
        <a>Tools, equipments</a>
        <a>Sports and outdoor</a>
        <a>Animal and pets</a>
        <a>Machinery tools</a>
        <a>More category</a>
      </div>

      {/* CENTER */}
      <div className="hero-center">
        <div className="hero-text">
          <h3>Latest trending</h3>
          <h1>Electronic items</h1>
          <button>Learn more</button>
        </div>
      </div>

      {/* RIGHT */}
      <div className="hero-right">

        <div className="user-card">
          <div className="user-info">
            <div className="avatar"></div>
            <div>
              <h4>Hi, user</h4>
              <p>let’s get started</p>
            </div>
          </div>

          <button className="btn-primary">Join now</button>
          <button className="btn-outline">Log in</button>
        </div>

        <div className="offer-card">
          Get US $10 off with a new supplier
        </div>

        <div className="quote-card">
          Send quotes with supplier preferences
        </div>

      </div>

    </div>
  );
};

export default Hero;