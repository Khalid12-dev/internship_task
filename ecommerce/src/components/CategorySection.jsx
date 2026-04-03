import React from "react";
import "./CategorySection.css";

// products images
import chair from "../assets/chair.png";
import lamp from "../assets/lamp.png";
import bed from "../assets/bed.png";
import pot from "../assets/pot.png";
import mixer from "../assets/mixer.png";
import blender from "../assets/blender.png";
import coffee from "../assets/coffee.png";
import plant from "../assets/plant.png";

import watch from "../assets/watch.png";
import camera from "../assets/camera.png";
import headphones from "../assets/headphones.png";
import kettle from "../assets/kettle.png";
import laptop from "../assets/laptop.png";
import phone from "../assets/phone.png";

const CategorySection = () => {
  return (
    <div className="category">

      {/* SECTION 1 */}
      <div className="section">

        <div className="banner banner1">
          <h2>Home and outdoor</h2>
          <button>Source now</button>
        </div>

        <div className="grid">
          <div className="card"><h4>Soft chairs</h4><p>From USD 19</p><img src={chair} /></div>
          <div className="card"><h4>Sofa & chair</h4><p>From USD 19</p><img src={lamp} /></div>
          <div className="card"><h4>Kitchen dishes</h4><p>From USD 19</p><img src={bed} /></div>
          <div className="card"><h4>Smart watches</h4><p>From USD 19</p><img src={pot} /></div>

          <div className="card"><h4>Kitchen mixer</h4><p>From USD 100</p><img src={mixer} /></div>
          <div className="card"><h4>Blenders</h4><p>From USD 39</p><img src={blender} /></div>
          <div className="card"><h4>Home appliance</h4><p>From USD 19</p><img src={coffee} /></div>
          <div className="card"><h4>Coffee maker</h4><p>From USD 10</p><img src={plant} /></div>
        </div>

      </div>

      {/* SECTION 2 */}
      <div className="section">

        <div className="banner banner2">
          <h2>Consumer electronics and gadgets</h2>
          <button>Source now</button>
        </div>

        <div className="grid">
          <div className="card"><h4>Smart watches</h4><p>From USD 19</p><img src={watch} /></div>
          <div className="card"><h4>Cameras</h4><p>From USD 89</p><img src={camera} /></div>
          <div className="card"><h4>Headphones</h4><p>From USD 10</p><img src={headphones} /></div>
          <div className="card"><h4>Smart watches</h4><p>From USD 90</p><img src={watch} /></div>

          <div className="card"><h4>Gaming set</h4><p>From USD 35</p><img src={headphones} /></div>
          <div className="card"><h4>Laptops & PC</h4><p>From USD 340</p><img src={laptop} /></div>
          <div className="card"><h4>Smartphones</h4><p>From USD 19</p><img src={phone} /></div>
          <div className="card"><h4>Electric kettle</h4><p>From USD 240</p><img src={kettle} /></div>
        </div>

      </div>

    </div>
  );
};

export default CategorySection;