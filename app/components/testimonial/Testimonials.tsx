import React from "react";
import "../../styles/testimonials.css";

const testimonials = [
  {
    name: "Rahul Mehta",
    role: "Villa Owner",
    feedback:
      "CityArt transformed our vision into a beautiful living space. Their attention to detail and understanding of Vastu made the entire experience seamless.",
  },
  {
    name: "Ananya Sharma",
    role: "Interior Client",
    feedback:
      "From design to execution, CityArt exceeded our expectations. The interiors feel luxurious yet practical. Highly recommended!",
  },
  {
    name: "Suresh Patel",
    role: "Commercial Project",
    feedback:
      "Professional, innovative, and reliable. Our office space is now modern, functional, and inspiring for our team.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="testimonialHeader">
        <h2>What Our Clients Say</h2>
        <p>
          Real stories from people who trusted CityArt to design their spaces.
        </p>
      </div>

      <div className="testimonialGrid">
        {testimonials.map((item, index) => (
          <div className="testimonialCard" key={index}>
            <p className="testimonialText">“{item.feedback}”</p>

            <div className="testimonialUser">
              <div className="avatar">
                {item.name.charAt(0)}
              </div>
              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
