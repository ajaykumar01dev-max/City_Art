import React, { useRef } from "react";
import Image from "next/image";
import { useEffect } from "react";
import "../../styles/projectPreview.css";
import projectImg  from "../../../public/images/projectimg1.jpeg";

const projects = [
  {
    title: "Modern Villa Design",
    category: "Residential",
    image: projectImg,
  },
  {
    title: "Luxury Interior Renovation",
    category: "Interior",
    image: projectImg ,
  },
  {
    title: "Corporate Office Space",
    category: "Commercial",
    image: projectImg ,
  },
];

export default function ProjectPreview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("show");
          observer.unobserve(element);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.unobserve(element);
  }, []);

  return (
    <section className="projectPreview" ref={sectionRef}>
      <div className="projectHeader">
        <h2>Our Featured Projects</h2>
        <p>
          A glimpse of spaces we’ve crafted with precision, creativity, and
          purpose.
        </p>
      </div>

      <div className="projectGrid">
        {projects.map((project, index) => (
          <div className="projectCard" key={index}>
            <div className="projectImage">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={index === 0}
              />

              <div className="projectOverlay">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="projectFooter">
        <a href="/projects" className="projectBtn">
          View All Projects
        </a>
      </div>
    </section>
  );
}
