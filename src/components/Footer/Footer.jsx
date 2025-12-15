import React from "react";
import { Link } from "react-scroll";

import "./Footer.css";

const Footer = ({ onFaqClick, openSizeGuide, openPrivacy, openTerms }) => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2 className="footer-logo">Maverick Dresses</h2>
          <p className="footer-tagline">
            Crafting Excellence in School Uniforms Since 2005
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">FB</a>
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">IN</a>
            <a href="#" aria-label="X">X</a>
          </div>
        </div>

        {/* Site Map */}
        <div className="footer-section">
          <h3>Site Map</h3>
          <ul>
            <li><Link className="react-scroll-link" to="hero" smooth={true} duration={500} offset={-100} spy={true} 
          activeClass="active"> Home  </Link></li>
            <li><Link className="react-scroll-link" to="about" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active"> About</Link> </li>
            <li><Link className="react-scroll-link" to="products" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active"> Products</Link> </li>
            <li><Link className="react-scroll-link" to="gallery" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active"> Gallery</Link> </li>
            <li><Link className="react-scroll-link" to="testimonials" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active">Testimonials</Link> </li>
            <li><Link className="react-scroll-link" to="contact" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active">Contact</Link> </li>
            <li><Link className="react-scroll-link" to="footer" smooth={true} duration={500} offset={-150} spy={true} 
          activeClass="active">Footer</Link> </li>
    
          </ul>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><button  onClick={onFaqClick}>FAQs</button></li>
            <li><button onClick={openSizeGuide}>Size Guide</button></li>
            <li><button onClick={openPrivacy}>Privacy Policy</button></li>
            <li><button onClick={openTerms}>Terms of Service</button></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact</h3>

          <p>+419 653 98 012</p>
 <p>
            <a
  href="mailto:maverickdresses@gmail.com?subject=Uniform%20Inquiry"
> maverickdresses@gmail.com </a>
            </p>
            
            <p><a
  href="https://www.google.com/maps/search/?api=1&query=NTA+Compound,+Ahmadu+Bello+Wy,+Victoria+Island,+Lagos"
  target="_blank"
  rel="noopener noreferrer"
>
  34, Ahmadu Bello Way, Victoria Island, Lagos.
</a>
</p> 
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Maverick Dresses. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
