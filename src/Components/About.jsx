
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">

      {/* LEFT IMAGE */}

      <div className="about-image">
        <img src="/babyshree.jpeg" alt="BabySri M" />

        <span className="about-image-label">
          CREATIVE DESIGNER
        </span>
      </div>

      {/* RIGHT CONTENT */}

      <div className="about-card">

        <span className="about-small-title">
          GET TO KNOW ME
        </span>

        <h2>
          ABOUT <span>ME</span>
        </h2>

        <p>
          Hi, I'm <strong>BabySri M</strong>, a creative graphic
          designer passionate about transforming ideas into
          impactful visual experiences.
        </p>

        <p>
          I specialize in <strong>social media design,
          creative carousel posts, poster design, and
          packaging design.</strong> I create designs that
          help businesses stand out and connect with their
          audiences through effective visual communication.
        </p>

        {/* CONTACT */}

        <div className="about-contact">

          <h3>CONTACT</h3>

          <div className="about-contact-links">
            <a href="mailto:babysrimanokaran303@gmail.com">
              ✉ EMAIL
            </a>
          </div>

        </div>

        {/* FOOTER */}

        <div className="about-footer">
          <span>CREATIVITY</span>
          <span>•</span>
          <span>DESIGN</span>
          <span>•</span>
          <span>INNOVATION</span>
        </div>

      </div>

    </section>
  );
};

export default About;