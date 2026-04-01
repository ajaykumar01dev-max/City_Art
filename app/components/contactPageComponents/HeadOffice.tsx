import "../../styles/contactPageStyles/headOffice.css"
export default function HeadOffice() {
  return (
    <section className="headOffice">
      <h2>Head Office</h2>

      <div className="officeCard mainOffice">
        <h3>CityArt – Head Office</h3>
        <p>Architects & Urban Planning Studio</p>

        <ul>
          <li>📍 2nd Floor, Skyline Plaza, MG Road, Bengaluru</li>
          <li>📞 +91 98765 43210</li>
          <li>✉️ contact@cityartstudio.com</li>
          <li>🕘 Mon – Sat | 9:30 AM – 6:30 PM</li>
        </ul>
      </div>
    </section>
  );
}
