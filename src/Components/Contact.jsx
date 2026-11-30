import "./Contact.css";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    const subject = encodeURIComponent("Portfolio Contact");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:yourmail@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section" id="contact">

      <div className="contact-container">

        {/* HEADING */}

        <div className="contact-heading">
          <span>GET IN TOUCH</span>

          <h2>
            CONTACT <span>ME</span>
          </h2>

          <p>
            Have a project or an opportunity? Let's connect!
          </p>
        </div>

        {/* CONTACT CONTENT */}

        <div className="contact-content">

          {/* LEFT SIDE */}

          <div className="contact-info">

            <h3>Let's Talk</h3>

            <p className="contact-description">
              I'm always interested in hearing about new projects,
              creative ideas and opportunities. Feel free to contact me!
            </p>

            {/* EMAIL */}

            <div className="contact-item">

              <div className="contact-icon">✉</div>

              <div>
                <h4>Email</h4>

                <a href="mailto:babysrimanokaran303@gmail.com">
                  babysrimanokaran303@gmail.com 
                </a>
              </div>

            </div>

            {/* PHONE */}

            <div className="contact-item">

              <div className="contact-icon">☎</div>

              <div>
                <h4>Phone</h4>

                <a href="tel:+916385704792">
                  +91 6385704792
                </a>
              </div>

            </div>

            {/* LOCATION */}

            <div className="contact-item">

              <div className="contact-icon">⌖</div>

              <div>
                <h4>Location</h4>

                <p>Vedaranyam</p>
              </div>

            </div>

            {/* LINKEDIN */}

            <div className="contact-item">

              <div className="contact-icon">in</div>

              <div>
                <h4>LinkedIn</h4>

                <a
                  href="https://www.linkedin.com/in/baby-sri-945377340"
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit My LinkedIn
                </a>
              </div>

            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <h3>Send Me a Message</h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>

            <button type="submit">
              Send Message →
            </button>

          </form>

        </div>

      </div>

      {/* FOOTER */}

      <div className="contact-footer">

        <p>© 2026 Babysri. All Rights Reserved.</p>

        <p>Designed with ❤️ by Babysri</p>

      </div>

    </section>
  );
};

export default Contact;