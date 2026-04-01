import React from "react";
import "../../styles/aboutPreview.css"
import Image from "next/image";
import AboutImg from "../../../public/images/projectimg1.jpeg"

export default function AboutPreview() {
  return (
    <section className="aboutPreview">
      {/* VISUAL SIDE */}
      <div className="aboutPreview-visuals">
        <Image
          src={AboutImg}
          alt="About CityArt"
          width={600}
          height={400}
        />
        <span className="visualAccent"></span>
      </div>

      {/* TEXT SIDE */}
      <div className="aboutPreview-text">
        <h1>About CityArt</h1>

        <p className="highlightText">
          We design thoughtful spaces that balance aesthetics, functionality,
          and human experience.
        </p>

        <p>
          CityArt is a multidisciplinary architecture and interior design studio
          specializing in residential, commercial, and urban spaces. Our work
          blends modern design principles with sustainability, cultural context,
          and Vastu-aligned planning.
        </p>

        <p>
          From concept to completion, we collaborate closely with our clients to
          deliver spaces that are timeless, functional, and deeply personal.
        </p>

        {/* STATS */}
        <div className="aboutStats">
          <div className="statItem">
            <h2>120+</h2>
            <span>Projects Completed</span>
          </div>

          <div className="statItem">
            <h2>10+</h2>
            <span>Years of Experience</span>
          </div>

          <div className="statItem">
            <h2>90+</h2>
            <span>Happy Clients</span>
          </div>

          <div className="statItem">
            <h2>6</h2>
            <span>Cities Served</span>
          </div>
        </div>

        <a href="/about" className="aboutCta">
          Learn More About Us
        </a>
      </div>
    </section>
  );
}
