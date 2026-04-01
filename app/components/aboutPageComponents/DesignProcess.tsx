// import "@/styles/about/designProcess.css";
import "../../styles/aboutPageStyle/designProcess.css";
const steps = [
  "Consultation",
  "Concept Planning",
  "Design Development",
  "Execution",
  "Final Handover",
];

export default function DesignProcess() {
  return (
    <section className="designProcess">
      <h2>Our Design Process</h2>
      <div className="processSteps">
        {steps.map((step, i) => (
          <div className="processStep" key={i}>
            <span>{i + 1}</span>
            <p>{step}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
