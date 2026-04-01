import "../../styles/contactPageStyles/mapSection.css";

export default function MapSection() {
  return (
    <section className="mapSection">
      <div className="mapInfo">
        <h2>Visit Our Studio</h2>
        <p>
          Walk in for consultations, design discussions,
          or to explore our completed works.
        </p>

        <a href="/contact" className="contactBtn">
          Schedule a Consultation
        </a>
      </div>

      <div className="mapEmbed">
        <iframe
          src="https://www.google.com/maps?q=Bangalore&output=embed"
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
