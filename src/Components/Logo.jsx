import "./Logo.css";

const Logo = () => {
  return (
    <section className="logo-section" id="logos">

      <div className="logo-heading">
        <h2><span>LOGO DESIGNS</span></h2>
        <p>Creative and unique logo designs</p>
      </div>

      <div className="logo-gallery">

        <div className="floating-logo logo-two">
          <img
            src="/Untitled-2.jpg-removebg-preview.png"
            alt="Logo Design 2"
          />
        </div>

        <div className="floating-logo logo-three">
          <img
            src="/Untitled-5.jpg-removebg-preview.png"
            alt="Logo Design 3"
          />
        </div>

        <div className="floating-logo logo-four">
          <img
            src="/Untitled-78.jpg-removebg-preview.png"
            alt="Logo Design 4"
          />
        </div>

        <div className="floating-logo logo-five">
          <img
            src="/WhatsApp_Image_2026-11-30_at_7.46.55_PM-removebg-preview.png"
            alt="Logo Design 5"
          />
        </div>

        <div className="floating-logo logo-six">
          <img
            src="/logo.png"
            alt="Logo Design 6"
          />
        </div>

      </div>

    </section>
  );
};

export default Logo;