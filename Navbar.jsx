const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">Portfolio</h2>

      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
        <li><a href="#certifications">Certifications</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      {/* 🌙 DARK MODE TOGGLE BUTTON */}
      <button
        className="dark-toggle"
        onClick={() => document.body.classList.toggle("dark-mode")}
      >
        Dark Mode
      </button>
    </nav>
  );
};

export default Navbar;