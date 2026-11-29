import "./Skills.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        {/* HEADING */}

        <div className="skills-heading">
          <span>MY CREATIVE EXPERTISE</span>
          <h2>DESIGN <span>SKILLS.</span></h2>
          <p>
            Creative tools and design techniques I use
            to transform ideas into visual experiences.
          </p>
        </div>

        {/* SKILL GRID */}

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">01</span>
              <span className="skill-icon">✳</span>
            </div>
            <h3>Figma</h3>
            <p>UI Design, Wireframing & Prototyping</p>
            <div className="skill-line"></div>
          </div>

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">02</span>
              <span className="skill-icon">◈</span>
            </div>
            <h3>Photoshop</h3>
            <p>Photo Editing & Creative Designs</p>
            <div className="skill-line"></div>
          </div>

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">03</span>
              <span className="skill-icon">✦</span>
            </div>
            <h3>CorelDRAW</h3>
            <p>Graphic Design & Print Materials</p>
            <div className="skill-line"></div>
          </div>

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">04</span>
              <span className="skill-icon">◇</span>
            </div>
            <h3>Illustrator</h3>
            <p>Vector Graphics & Illustration</p>
            <div className="skill-line"></div>
          </div>

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">05</span>
              <span className="skill-icon">⌘</span>
            </div>
            <h3>Wireframing</h3>
            <p>Website Layout & User Flow</p>
            <div className="skill-line"></div>
          </div>

          <div className="skill-card">
            <div className="skill-top">
              <span className="skill-number">06</span>
              <span className="skill-icon">✧</span>
            </div>
            <h3>Prototyping</h3>
            <p>Interactive & User-Friendly Interfaces</p>
            <div className="skill-line"></div>
          </div>

        </div>

        {/* RIGHT SIDE DOT PATTERN */}

        <div className="skills-dot-pattern"></div>

        {/* BOTTOM TEXT */}

        <div className="skills-footer">
          <span>CREATIVITY</span>
          <span>✦</span>
          <span>DESIGN THINKING</span>
          <span>✦</span>
          <span>VISUAL STORYTELLING</span>
        </div>

      </div>

    </section>
  );
};

export default Skills;