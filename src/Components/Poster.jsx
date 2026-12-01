import "./Poster.css";

const posters = [
  {
    id: 1,
    title: "Bright Future",
    category: "Education Poster",
    image: "/EDUCATION POSTER.jpg.jpeg",
  },
  {
    id: 2,
    title: "Spicy Kitchen",
    category: "Food Advertisement",
    image: "/poster.jpg.jpeg",
  },
  {
    id: 3,
    title: "Pink Chocolate",
    category: "Product Advertisement",
    image: "/Android Expanded - 1.jpg",
  },
  {
    id: 4,
    title: "Explore The World",
    category: "Travel Advertisement",
    image: "poster4.jpeg",
  },
  {
    id: 5,
    title: "New Poster Design",
    category: "Creative Advertisement",
    image: "/travel.jpeg",
  },
];

const Poster = () => {
  return (
    <section className="poster-section" id="poster">

      {/* SPIRAL DECORATIONS */}
      <div className="poster-curve one"></div>
      <div className="poster-curve two"></div>

      {/* BACKGROUND TEXT */}
      <div className="poster-bg-text">CREATIVE</div>
      <div className="poster-bg-outline">DESIGN</div>

      {/* DECORATIVE STARS */}
      <div className="poster-star one">✦</div>
      <div className="poster-star two">✧</div>
      <div className="poster-star three">✦</div>

      {/* FLIGHT PATH */}
      <div className="poster-flight one"></div>
      <div className="poster-flight two"></div>

      {/* MAIN CONTAINER */}
      <div className="poster-container">

        {/* HEADING */}
        <div className="poster-heading">
          <h2>
            Poster <span>Designs.</span>
          </h2>

          <p>
            Creative posters designed with passion,
            colors and imagination.
          </p>
        </div>

        {/* POSTER GRID */}
        <div className="poster-grid">

          {posters.map((poster) => (
            <div className="poster-card" key={poster.id}>

              <div className="poster-image">
                <img
                  src={poster.image}
                  alt={poster.title}
                />
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Poster;