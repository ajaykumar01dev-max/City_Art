import "../../styles/contactPageStyles/branches.css";

const branches = [
  {
    name: "Mumbai Studio",
    focus: "Commercial & Interior Projects",
    location: "Andheri East, Mumbai",
    phone: "+91 99887 66554",
  },
  {
    name: "Hyderabad Studio",
    focus: "Residential & Vastu Planning",
    location: "Banjara Hills, Hyderabad",
    phone: "+91 91234 55667",
  },
  {
    name: "Pune Studio",
    focus: "Urban Design & Renovations",
    location: "Hinjewadi Phase 1, Pune",
    phone: "+91 93456 77889",
  },
];

export default function Branches() {
  return (
    <section className="branches">
      <h2>Our Branches</h2>

      <div className="branchGrid">
        {branches.map((branch, index) => (
          <div className="officeCard" key={index}>
            <h3>{branch.name}</h3>
            <p>{branch.focus}</p>
            <span>📍 {branch.location}</span>
            <span>📞 {branch.phone}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
