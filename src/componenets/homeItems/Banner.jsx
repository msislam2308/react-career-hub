import React from "react";
import "./Banner.css";

const Banner = () => {
  return (
    <header className="header">
      <nav>
        <h3 className="nav-title">
          Sa<span className="span-style">g</span>or
        </h3>
        <ul>
          <li>
            <a href="">Portfolio</a>
          </li>
          <li>
            <a href="">About</a>
          </li>
          <button className="btcolor">
            <a href="">Hire Me</a>
          </button>
        </ul>
      </nav>

      <div className="banner">
        <div className="banner-content">
          <h3 className="banner-greeting">Hello, I'm </h3>
          <h1 className="banner-title">
            <b>
              <i>MD.SAGOR ISLAM</i>
            </b>
          </h1>
          <p className="banner-description">
            Shot what able cold new see hold. Friendly as an betrayed formerly
            he. Morning because as to society behaved moments.
          </p>

          <div style={{ display: "flex", gap: "10px" }}>
            <button className="btcolor">
              <i className="fa-solid fa-download"></i> Download CV
            </button>
            <button className="btcolor">
              <i className="fa-solid fa-phone"></i> Contact
            </button>
          </div>
        </div>

        <img src="image/developer.png" alt="" className="banner-img" />
        <img src="image/sagor.png" alt="" className="profile-pic" />
      </div>
    </header>
  );
};

export default Banner;
