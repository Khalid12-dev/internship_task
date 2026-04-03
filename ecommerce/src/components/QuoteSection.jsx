import React from "react";
import "./QuoteSection.css";

const QuoteSection = () => {
  return (
    <div className="quote-section">

      {/* LEFT TEXT */}
      <div className="quote-left">
        <h1>An easy way to send requests to all suppliers</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit,
          sed do eiusmod tempor incididunt.
        </p>
      </div>

      {/* RIGHT FORM */}
      <div className="quote-box">
        <h3>Send quote to suppliers</h3>

        <input type="text" placeholder="What item you need?" />
        <textarea placeholder="Type more details"></textarea>

        <div className="quote-row">
          <input type="text" placeholder="Quantity" />
          <select>
            <option>Pcs</option>
            <option>Kg</option>
            <option>Boxes</option>
          </select>
        </div>

        <button>Send inquiry</button>
      </div>

    </div>
  );
};

export default QuoteSection;