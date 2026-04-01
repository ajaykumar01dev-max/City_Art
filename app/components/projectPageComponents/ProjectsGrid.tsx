import "../../styles/projectPageStyle/projectsGrid.css";

const projects = [
  {
    title: "Modern Villa",
    category: "Residential",
    image: "/projects/project1.jpg",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    image: "/projects/project2.jpg",
  },
  {
    title: "Luxury Apartment",
    category: "Interior",
    image: "/projects/project3.jpg",
  },
  {
    title: "Urban Plaza",
    category: "Urban",
    image: "/projects/project4.jpg",
  },
  {
    title: "Retail Space",
    category: "Commercial",
    image: "/projects/project5.jpg",
  },
  {
    title: "Landscape Garden",
    category: "Residential",
    image: "/projects/project6.jpg",
  },
];

export default function ProjectsGrid() {
  return (
    <section className="projectsGridSection">
      <div className="projectsGrid">
        {projects.map((project, index) => (
          <div className="projectCard" key={index}>
            <div
              className="projectImage"
              style={{ backgroundImage: `url(${project.image})` }}
            >
              <div className="projectOverlay">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
