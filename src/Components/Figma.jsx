import "./Figma.css";

const figmaProjects = [
  {
    id: 1,
    title: "App Design 01",
    category: "Mobile Application Design",
    image: "/figma1.png",
  },
  {
    id: 2,
    title: "App Design 02",
    category: "Mobile Application Design",
    image: "/figma2.png",
  },
];

function Figma() {
  return (
    <section className="figma-section">

      <div className="figma-heading">
        <span>MY CREATIVE WORK</span>
        <h1>
          Figma <i>Designs</i>
        </h1>
      </div>

      <div className="figma-grid">

        {figmaProjects.map((project) => (
          <div className="figma-card" key={project.id}>

            <img
              src={project.image}
              alt={project.title}
            />

            <div className="figma-overlay">
              <h2>{project.title}</h2>
              <p>{project.category}</p>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Figma;