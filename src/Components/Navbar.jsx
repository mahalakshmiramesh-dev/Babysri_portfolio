import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="nav-logo">
        <h2>BabySri M</h2>
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#project-table">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* Contact Button */}
      <div className="nav-button">
        <a href="mailto:babysrimanokaran303@gmail.com">
          Let's Talk ↗
        </a>
      </div>

    </nav>
  );
};

export default Navbar;