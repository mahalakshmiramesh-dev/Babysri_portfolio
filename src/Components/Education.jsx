import "./Education.css";

const Education = () => {
  return (
    <section className="education" id="education">

      <div className="education-container">

        <div className="education-heading">
          <span>MY QUALIFICATION</span>
          <h2>Education<span>.</span></h2>
          <p>My academic journey and educational background.</p>
        </div>

        <div className="education-list">

          {/* DEGREE */}
          <div className="education-card">
            <div className="education-year">2018 - 2021</div>

            <div className="education-details">
              <span>01 / UNDERGRADUATE</span>
              <h3>B.Sc Computer Science</h3>
              <h4>EGS Pillai Arts & Science College</h4>
              <p>Nagapattinam</p>
              <div className="education-score">76.5%</div>
            </div>
          </div>

          {/* HSC */}
          <div className="education-card">
            <div className="education-year">HSC</div>

            <div className="education-details">
              <span>02 / HIGHER SECONDARY</span>
              <h3>Higher Secondary Certificate</h3>
              <h4>Government Girls Higher Secondary School</h4>
              <p>Vedharanyam</p>
              <div className="education-score">73.5%</div>
            </div>
          </div>

          {/* SSLC */}
          <div className="education-card">
            <div className="education-year">SSLC</div>

            <div className="education-details">
              <span>03 / SECONDARY</span>
              <h3>Secondary School Leaving Certificate</h3>
              <h4>Government Girls Higher Secondary School</h4>
              <p>Vedharanyam</p>
              <div className="education-score">77.4%</div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Education;