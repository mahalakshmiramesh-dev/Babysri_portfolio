import "./UIUX.css";

const uiuxProjects = [
  {
    id: 1,
    title: "UI/UX Design 01",
    category: "Website UI Design",
    image: "/MacBook Air - 1.jpg",
  },
  {
    id: 2,
    title: "UI/UX Design 02",
    category: "Mobile App UI Design",
    image: "/web.jpg",
  },
];

const UIUX = () => {
  return (
    <section className="uiux-section" id="uiux">

      {/* UI WIREFRAME PATTERN */}
      <div className="uiux-pattern pattern-one"></div>
      <div className="uiux-pattern pattern-two"></div>
      <div className="uiux-pattern pattern-three"></div>

      <div className="uiux-container">

        {/* HEADING */}
        <div className="uiux-heading">
          <span>MY CREATIVE WORK</span>

          <h2>
            UI/UX <span>Designs.</span>
          </h2>

          <p>
            Creative user interfaces and experiences
            designed with simplicity and creativity.
          </p>
        </div>

        {/* PROJECTS */}
        <div className="uiux-grid">

          {uiuxProjects.map((project) => (
            <div className="uiux-card" key={project.id}>

              <div className="uiux-image">
                <img
                  src={project.image}
                  alt={project.title}
                />
              </div>

              <div className="uiux-info">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default UIUX;