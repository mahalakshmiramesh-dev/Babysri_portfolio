import "./Experience.css";

const Experience = () => {
  return (
    <section className="experience" id="experience">

      <div className="experience-container">

        {/* HEADING */}
        <div className="experience-heading">
          <span>MY PROFESSIONAL JOURNEY</span>
          <h2>Work Experience<span>.</span></h2>
          <p>My professional experience and responsibilities.</p>
        </div>

        {/* EXPERIENCE 1 */}
        <div className="experience-card">

          <div className="experience-date">
            <span>JAN 2024</span>
            <div className="experience-line"></div>
            <span>APR 2025</span>
          </div>

          <div className="experience-details">
            <span className="experience-count">01 / GRAPHIC DESIGN</span>

            <h3>Graphic Designer</h3>

            <h4>Kumar Digital</h4>

            <p className="experience-location">
              Vedaranyam
            </p>

            <p className="experience-description">
              Designed attractive posters, brochures, and marketing
              materials based on client requirements. Used Photoshop,
              Illustrator, and CorelDRAW to create creative visual content.
            </p>

            <div className="experience-tags">
              <span>Photoshop</span>
              <span>Illustrator</span>
              <span>CorelDRAW</span>
            </div>
          </div>

        </div>

        {/* EXPERIENCE 2 */}
        <div className="experience-card">

          <div className="experience-date">
            <span>NOV 2022</span>
            <div className="experience-line"></div>
            <span>DEC 2024</span>
          </div>

          <div className="experience-details">
            <span className="experience-count">02 / BACK OFFICE</span>

            <h3>Back Office Executive</h3>

            <h4>Shriram Chits India Pvt. Ltd.</h4>

            <p className="experience-description">
              Managed records, data entry, document verification,
              report preparation, and daily office operations.
            </p>

            <div className="experience-tags">
              <span>Data Entry</span>
              <span>Documentation</span>
              <span>Office Operations</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Experience;