import React from "react";
import "../styles/Home.css";
import hero from "../assets/hero.png";
import vector from "../assets/vector.svg";
import group from "../assets/Group 1.svg";
import three from "../assets/three.svg";
import job from "../assets/job-desktop.svg";
import page from "../assets/page-1.svg";
import inten from "../assets/inten.svg";
import product from "../assets/product.jpg";
import rectange from "../assets/rectange.jpg";
import location from "../assets/location.svg";
import call from "../assets/call.svg";
import mail from "../assets/mail.svg";
function Home() {
  return (
    <>
      <div className="hero-background">
        <div className="hero">
          <div className="align">
            <div className="first">
              <div className="hero-tittle">KK Techno System</div>
              <div className="hero-middle">
                Design and Develop the hardware and software Productus
              </div>
              <div className="hero-bottom">
                This organization was established to keep in tune with the
                developing technologies in the field of Electrical, Electronics,
                Instrumentation, Mechanical, Chemical etc.
              </div>
            </div>
          </div>
          <div className="hero-detail">
            <div className="hero-details">
            <div>
              <div className="detail-text">1232</div>
              <div className="detail-textes">Clients</div>
            </div>
            <div>
              <div className="detail-text">521</div>
              <div className="detail-textes">Projects</div>
            </div>
              </div>
              <div className="hero-details">
            <div>
              <div className="detail-text">1050</div>
              <div className="detail-textes">supports</div>
            </div>
            <div>
              <div className="detail-text">250</div>
              <div className="detail-textes">worker</div>
            </div>
            </div>
          </div>
        </div>
      </div>
      {/* about us section */}
      <div className="about-us-background">
        <div className="about-us">
        <div className="about-us-hero">
          <div className="about-us-title">About Us</div>
          <div className="about-us-text">
            KK Technosystems, established in 1986, with a prime motto to “Design
            and Develop the Hardware and Software products” is headed by an
            educationalist and Ex-Scientist from Government of India, with the
            enormous experience gained in Research & Development.
          </div>
        </div>
          <div className="about-us-down">
            <div className="home-content-title">
              <img src={vector} alt="" />
              <div className="about-text">Organization</div>
            </div>
            <div className="home-content-title">
              <img src={group} alt="" />
              <div className="about-text">Various Departments</div>
            </div>
            <div className="home-content-title">
              <img src={three} alt="" />
              <div className="about-text">Company</div>
            </div>
          </div>
        </div>
      </div>

      {/* services section */}
      <div className="services-background">
        <div className="services">
          <div className="services-title">Services</div>
        </div>
        <div className="services">
          <div className="services-box">
            <img src={job} alt="" />
            <div className="service-under">Courses</div>
            <div className="service-text">
              We are conducting the course program in the different areas. The
              objective of this Course is to impart a solid understanding of the
              role of more
            </div>
          </div>
          <div className="services-box">
            <img src={page} alt="" />
            <div className="service-under">Acadamic Projects</div>
            <div className="service-text">
              We “KK Techno-Systems” is a 37 years old Software & Embedded
              Development organization. We are offering Excellent Projects for
              Colleges / Industry more
            </div>
          </div>
          <div className="services-box">
            <img src={inten} alt="" />
            <div className="service-under">Industrial & Trinning</div>
            <div className="service-text">
              Modern Technical training in industry is an integral part of
              engineering education development it aims at providing the
              technical more
            </div>
          </div>
        </div>
      </div>
      {/* Products catagoru */}
      <div className="products-background">
        <div className="products-title">Products Category</div>

        <div className="products-scroll-container">
        <div className="products-align-one">
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
        </div>
        </div>
        
        <div className="products-align-two">
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
          <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div>
          {/* <div className="products">
            <img src={product} alt="" />
            <div className="products-text">IOT Systems</div>
          </div> */}
        </div>
        <div>
          <a href="/">See more..</a>
        </div>
      </div>

      {/* Products */}
      <div className="main-background">
        <div className="main-title">Products</div>
        <div className="main-detail">
          <img src={rectange} alt="" />
          <div className="main-text">
            <div className="main-texts">SCR Characteristics Trainer</div>
            <div className="main-textarea">
              <li>Basic static characteristics study trainer.</li>
              <li>LM723 based variable DC power supply (0-30V) for SCR Vak.</li>
              <li>LM723 based variable DC power supply (0-12V) for gate voltage of all devices.</li>
              <li>Separate section for SCR/TRIAC characteristics.</li>
            </div>
          </div>
        </div>
      
        <div className="main-detail-middle">
          <div className="main-text">
            <div className="main-texts">SCR Characteristics Trainer</div>
            <div className="main-textarea">
              <li>Basic static characteristics study trainer.</li>
              <li>LM723 based variable DC power supply (0-30V) for SCR Vak.</li>
              <li>LM723 based variable DC power supply (0-12V) for gate voltage of all devices.</li>
              <li>Separate section for SCR/TRIAC characteristics.</li>
            </div>
          </div>
          <img src={rectange} alt="" />
        </div>
      
        <div className="main-detail">
          <img src={rectange} alt="" />
          <div className="main-text">
            <div className="main-texts">SCR Characteristics Trainer</div>
            <div className="main-textarea">
              <li>Basic static characteristics study trainer.</li>
              <li>LM723 based variable DC power supply (0-30V) for SCR Vak.</li>
              <li>LM723 based variable DC power supply (0-12V) for gate voltage of all devices.</li>
              <li>Separate section for SCR/TRIAC characteristics.</li>
            </div>
          </div>
        </div>
        <a href="/">See more..</a>
      </div>
      {/* qurrry */}
      {/* LEFT */}
      <div className="qurry-background">
        <div className="left">
          <div className="left-main">
            <div className="left-title">KK Techno Systems</div>
            <div className="left-text">
              The company has also its own R&D wing recognized by Department of
              Scientific & Industrial Research, Government of India. By
              increasing its operations multifold the company has provided
              employment to more people in its various different department
            </div>
          </div>
          <div className="left-down-main">
            <div className="left-down">
              <div className="left-down-box">
                <div>
                  <img src={location} alt="" />
                </div>
                <div className="left-down-box-text">
                  <div className="left-down-textes">Location</div>
                  <div className="left-down-textes-down">
                    No: 75, Electronics Estate, Perungudi, Chennai-96, India
                  </div>
                </div>
              </div>
              <div className="left-down-box">
                <div>
                  <img src={mail} alt="" />
                </div>
                <div className="left-down-box-text">
                  <div className="left-down-textes">Email:</div>
                  <div className="left-down-textes-down">
                    sales@vimicrosystems.com
                  </div>
                </div>
              </div>
              <div className="left-down-box">
                <div>
                  <img src={call} alt="" />
                </div>
                <div className="left-down-box-text">
                  <div className="left-down-textes">Call:</div>
                  <div className="left-down-textes-down">
                    +91-44 2496 1842, 2496 1852
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* RIGHT */}
        <div className="right">
          <div className="right-first">
            <div className="right-name">Name</div>
            <input type="text" className="right-text" />
          </div>
          <div className="right-first">
            <div className="right-name">Email</div>
            <input type="email" className="right-text" />
          </div>
          <div className="right-first-hide">
            <div className="right-name">Coments</div>
            <input type="text" className="right-text" />
          </div>
          <div className="right-text-comments">
            <div className="right-name">Comments</div>
            <input type="text" className="right-text-bottom" />
          </div>
          
          <div className="right-first">
            <div>
              <button className="right-button">
                <div className="right-button-text">BOOK AN ENQURY</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
