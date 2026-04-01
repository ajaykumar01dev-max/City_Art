import "../../styles/servicePageStyles/servicesList.css"
const services = [
  {
    title: "Architectural Design",
    desc: "Innovative residential and commercial architectural solutions.",
    icon: "🏛️",
  },
  {
    title: "Interior Design",
    desc: "Functional, elegant interiors tailored to your lifestyle.",
    icon: "🛋️",
  },
  {
    title: "Urban Planning",
    desc: "Sustainable city planning and large-scale developments.",
    icon: "🏙️",
  },
  {
    title: "Landscape Design",
    desc: "Nature-integrated outdoor spaces and green environments.",
    icon: "🌿",
  },
  {
    title: "Renovation & Remodeling",
    desc: "Transforming existing spaces into modern environments.",
    icon: "🔨",
  },
  {
    title: "Project Consultation",
    desc: "Expert guidance from concept to execution.",
    icon: "📐",
  },
];

export default function ServicesList() {
  return (
    <section className="servicesList">
      <h2>What We Offer</h2>

      <div className="servicesGrid">
        {services.map((service, index) => (
          <div className="serviceCard" key={index}>
            <span className="icon">{service.icon}</span>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
