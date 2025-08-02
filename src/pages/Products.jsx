import "../styles/products.css";
import React, { useState, useEffect } from "react";
function div() {
  const [first, setFirst] = useState(true);
  const [second, setSecond] = useState(true);
  const [third, setThird] = useState(true);
  const [fourth, setFourth] = useState(false);
  const [fifth, setFifth] = useState(false);

  return (
    <div className="products-page">
      <div className="products-header">Products Categories</div>
      <div className="products-sub-header">
        <div className="products-list">
          <div className="product-tittle">
            <div className="products-tittle-text">IoT & Wireless Systems</div>
            <div
              className="products-tittle-text"
              onClick={() => setFirst((pre) => !pre)}
            >
              {first ? "▶" : "▼"}
            </div>
          </div>

          <div className={`products-item-wrapper ${first ? "open" : ""}`}>
            <div className="products-item">
              <div className="products-scroll-wrapper">
                <div className="products-item-card-align">
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-list">
          <div className="product-tittle">
            <div className="products-tittle-text">IoT & Wireless Systems</div>
            <div
              className="products-tittle-text"
              onClick={() => setSecond((pre) => !pre)}
            >
              {second ? "▶" : "▼"}
            </div>
          </div>

          <div className={`products-item-wrapper ${second ? "open" : ""}`}>
            <div className="products-item">
              <div className="products-scroll-wrapper">
                <div className="products-item-card-align">
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                  <div className="products-item-card">
                    <div className="products-items-img"></div>
                    <div className="product-items-img-text">IOT Systems</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-list">
          <div className="product-tittle">
            <div className="products-tittle-text">IoT & Wireless Systems</div>
            <div
              className="products-tittle-text"
              onClick={() => setThird((pre) => !pre)}
            >
              {third ? "▶" : "▼"}
            </div>
          </div>

          <div className={`products-item-wrapper ${third ? "open" : ""}`}>
            <div className="products-item">
              <div className="products-item-card-align">
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-list">
          <div className="product-tittle">
            <div className="products-tittle-text">IoT & Wireless Systems</div>
            <div
              className="products-tittle-text"
              onClick={() => setFourth((pre) => !pre)}
            >
              {fourth ? "▶" : "▼"}
            </div>
          </div>

          <div className={`products-item-wrapper ${fourth ? "open" : ""}`}>
            <div className="products-item">
              <div className="products-item-card-align">
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="products-list">
          <div className="product-tittle">
            <div className="products-tittle-text">IoT & Wireless Systems</div>
            <div
              className="products-tittle-text"
              onClick={() => setFifth((pre) => !pre)}
            >
              {fifth ? "▶" : "▼"}
            </div>
          </div>

          <div className={`products-item-wrapper ${fifth ? "open" : ""}`}>
            <div className="products-item">
              <div className="products-item-card-align">
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
                <div className="products-item-card">
                  <div className="products-items-img"></div>
                  <div className="product-items-img-text">IOT Systems</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default div;
