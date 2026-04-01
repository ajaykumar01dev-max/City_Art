"use client"
import AboutPreview from "./components/about/AboutPreview";
import ContactPreview from "./components/contacts/Contact";
import ProjectPreview from "./components/project/ProjectPreview";
import ServicesPreview from "./components/services/ServicesPreview";
import Testimonials from "./components/testimonial/Testimonials";
import "./styles/homeHero.css";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="home-hero" id="home-hero">
        <div className="home-hero-content">
          <h1>Welcome to CityArt</h1>
          <p>
            Discover the vibrant art scene in your city.
          </p>

          <div className="button-container">
            <Link href="/projects">
              <button className="primary-btn">Explore Art</button>
            </Link>
            <Link href="/contact">
              <button className="secondary-btn">Get a Free Consultation</button>
            </Link>

          </div>
        </div>
      </section>


      <AboutPreview />
      <ServicesPreview />
      <ProjectPreview />
      <Testimonials />
      <ContactPreview />

    </main>
  );
}
