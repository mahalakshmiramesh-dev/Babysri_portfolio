
import "./ProjectTable.css";

const ProjectTable = () => {
  return (
    <section className="project-table" id="project-table">

      <div className="project-table-container">

        {/* BACKGROUND DECORATIONS */}

        <div className="curve-design curve-one"></div>
        <div className="curve-design curve-two"></div>

        <div className="big-background-text">
          CREATIVE
        </div>

        <div className="big-background-outline">
          DESIGN
        </div>

        {/* HEADING */}

        <div className="project-table-heading">
          <h2>
            TABLE OF <span>PROJECTS</span>
          </h2>
        </div>

        {/* FLOATING PROJECTS */}

        <div className="floating-projects">

          <a href="/logo-design" className="float-item item1">
            LOGO DESIGN
          </a>

          <a href="/poster-design" className="float-item item2">
            POSTER DESIGN
          </a>

          <a href="/brochure-design" className="float-item item3">
            BROCHURE DESIGN
          </a>

          <a href="/figma-design" className="float-item item4">
            FIGMA DESIGN
          </a>

          <a href="/ui-ux-design" className="float-item item5">
            UI/UX DESIGN
          </a>

        </div>

        {/* DECORATIVE STARS */}

        <div className="project-star star-one">✦</div>
        <div className="project-star star-two">✧</div>
        <div className="project-star star-three">✦</div>

      </div>

    </section>
  );
};

export default ProjectTable;
