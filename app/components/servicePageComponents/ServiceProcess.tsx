import "../../styles/servicePageStyles/serviceProcess.css"
const steps = [
  { step: "01", title: "Consultation", desc: "Understanding your vision & requirements." },
  { step: "02", title: "Planning", desc: "Concept development & feasibility analysis." },
  { step: "03", title: "Design", desc: "Detailed drawings & design finalization." },
  { step: "04", title: "Execution", desc: "Project coordination & quality delivery." },
];

export default function ServiceProcess() {
  return (
    <section className="serviceProcess">
      <h2>Our Process</h2>

      <div className="processGrid">
        {steps.map((item, index) => (
          <div className="processCard" key={index}>
            <span>{item.step}</span>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
