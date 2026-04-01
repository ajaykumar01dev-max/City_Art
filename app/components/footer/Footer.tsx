import React from "react";
import "../../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footerContainer">
        {/* BRAND */}
        <div className="footerBrand">
          <h2>CityArt</h2>
          <p>
            Designing thoughtful spaces that balance aesthetics, functionality,
            and lifestyle. Architecture, interiors & planning — crafted with care.
          </p>
        </div>

        {/* LINKS */}
        <div className="footerLinks">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* SERVICES */}
        <div className="footerLinks">
          <h4>Services</h4>
          <ul>
            <li>Architecture Design</li>
            <li>Interior Design</li>
            <li>Renovation</li>
            <li>Vastu Planning</li>
            <li>Project Consulting</li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="footerContact">
          <h4>Contact</h4>
          <p>📍 CityArt Architects, Your City, India</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ contact@cityartdesigns.com</p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footerBottom">
        <p>© {new Date().getFullYear()} CityArt. All rights reserved.</p>
      </div>
    </footer>
  );
}
