import React from "react";
import "../../styles/contactStyle.css";

export default function ContactPreview() {
  return (
    <section className="contactPreview">
      <div className="contactContainer">
        {/* LEFT CONTENT */}
        <div className="contactInfo">
          <h2>Let’s Build Something Beautiful</h2>
          <p>
            Have a project in mind? Whether it’s a new home, interior design,
            or renovation, CityArt is here to turn your vision into reality.
          </p>

          <div className="contactDetails">
            <div>
              <span>📍</span>
              <p>CityArt Architects, Main Road, Your City, India</p>
            </div>
            <div>
              <span>📞</span>
              <p>+91 98765 43210</p>
            </div>
            <div>
              <span>✉️</span>
              <p>contact@cityartdesigns.com</p>
            </div>
          </div>

          <a href="/contact" className="contactCTA">
            Book a Free Consultation
          </a>
        </div>

        {/* RIGHT MAP */}
        <div className="contactMap">
          <iframe
            src="https://www.google.com/maps?q=New%20Delhi&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}
