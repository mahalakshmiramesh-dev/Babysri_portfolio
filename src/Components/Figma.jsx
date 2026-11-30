
import "./Figma.css";

const figmaProjects = [
  {
    id: 1,
    number: "01",
    title: "Food Ordering App",
    category: "Mobile Application Design",
    description:
      "A modern food ordering mobile application designed to make online food ordering simple and convenient. Users can explore restaurants, browse food menus, view product details, add items to their cart and place orders easily.",
    features: [
      "Restaurant & Food Browsing",
      "Food Categories",
      "Add to Cart",
      "Easy Order Placement",
    ],
    image: "/food app.jpeg",
  },
  {
    id: 2,
    number: "02",
    title: "Fitness App",
    category: "Health & Fitness Application",
    description:
      "A user-friendly fitness application designed to help users maintain a healthy lifestyle. The app allows users to track daily workouts, monitor fitness progress, explore exercise routines and manage their daily fitness goals.",
    features: [
      "Workout Tracking",
      "Daily Fitness Goals",
      "Exercise Categories",
      "Progress Monitoring",
    ],
    image: "/fitness.png",
  },
];

function Figma() {
  return (
    <section className="figma-section">

      <div className="figma-heading">
        <h1>
          Figma <i>Designs</i>
        </h1>
      </div>

      <div className="figma-projects">

        {figmaProjects.map((project) => (
          <div className="figma-project-row" key={project.id}>

            <div className="figma-image-box">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="figma-content">

              <span className="figma-number">
                PROJECT {project.number}
              </span>

              <h2>{project.title}</h2>

              <h4>{project.category}</h4>

              <p>{project.description}</p>

              <div className="figma-features">
                {project.features.map((feature, index) => (
                  <span key={index}>{feature}</span>
                ))}
              </div>

              <div className="figma-tag">
                DESIGNED WITH FIGMA
              </div>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Figma;
