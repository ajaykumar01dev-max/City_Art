import { useEffect, useRef } from "react";
import "../../styles/servicesPreview.css";
import {
  FaDraftingCompass,
  FaCouch,
  FaCity,
  FaTools,
  FaCompass,
  FaTasks,
} from "react-icons/fa";

const services = [
  {
    icon: <FaDraftingCompass />,
    title: "Architectural Design",
    description:
      "Concept-driven architectural solutions balancing aesthetics and functionality.",
  },
  {
    icon: <FaCouch />,
    title: "Interior Design",
    description:
      "Refined interiors that enhance comfort, elegance, and everyday living.",
  },
  {
    icon: <FaCity />,
    title: "Urban Planning",
    description:
      "Strategic planning for future-ready, efficient urban environments.",
  },
  {
    icon: <FaTools />,
    title: "Renovation & Remodeling",
    description:
      "Modern upgrades that elevate value and usability of spaces.",
  },
  {
    icon: <FaCompass />,
    title: "Vastu Consultation",
    description:
      "Design aligned with Vastu principles for harmony and balance.",
  },
  {
    icon: <FaTasks />,
    title: "Project Management",
    description:
      "End-to-end execution ensuring quality, clarity, and timelines.",
  },
];

export default function ServicesPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("show");
          observer.unobserve(element); // stop observing after reveal
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, []);



  return (
    <section className="servicesPreview" ref={sectionRef}>
      <div className="servicesHeader">
        <h2>Our Services</h2>
        <p>
          Comprehensive architectural and interior solutions crafted with
          precision and purpose.
        </p>
      </div>

      <div className="servicesGrid">
        {services.map((service, index) => (
          <div className="serviceCard" key={index}>
            <div className="serviceIcon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
