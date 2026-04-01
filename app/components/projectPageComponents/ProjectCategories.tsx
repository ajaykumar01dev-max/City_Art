import "../../styles/projectPageStyle/projectCategories.css";

export default function ProjectCategories() {
  return (
    <section className="projectCategories">
      <button className="active">All</button>
      <button>Residential</button>
      <button>Commercial</button>
      <button>Interior</button>
      <button>Urban</button>
    </section>
  );
}
