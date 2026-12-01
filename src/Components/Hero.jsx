import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero" id="home">

      {/* LEFT CONTENT */}

      <div className="hero-content">

        <h1 className="hero-hello">
          HELLO, I'M
        </h1>

        <h2 className="hero-name">
          BABYSRI M
        </h2>

        <h3 className="hero-role">
          Designing Ideas Into Beautiful Visual Experiences.
        </h3>

        <p>
          I'm a Creative Graphic Designer and UI/UX Designer
          passionate about creating visually appealing designs
          and user-friendly interfaces. Skilled in Figma,
          Photoshop, CorelDRAW, poster design, branding
          and responsive web design.
        </p>

        {/* DESIGN SKILLS */}

        <div className="hero-skills">
          <span>GRAPHIC DESIGN</span>
          <span>UI/UX DESIGN</span>
          <span>FIGMA</span>
        </div>

        {/* BUTTONS */}

        <div className="hero-buttons">

          <a href="#project-table" className="hero-btn">
            Explore My Work
          </a>

          <a href="/babysri.pdf" className="hero-btn resume-btn" download>
            Download Resume
          </a>

          <a href="#contact" className="hero-btn">
            Get in Touch
          </a>

        </div>

      </div>

      {/* RIGHT IMAGE */}

      <div className="hero-image">

        <div className="image-border">
          <img src="/babyshre.jpeg" alt="BabySri M" />
        </div>

        <div className="hero-image-text">
          <span>CREATIVE</span>
          <h3>DESIGNER</h3>
        </div>

      </div>

    </section>
  );
};

export default Hero;