import { useState } from "react";
import { FaLinkedin, FaGithub, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2>Govind Maurya</h2>

      {/* Hamburger Icon */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
        <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
        <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
        <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>

        <li>
          <a href="https://www.linkedin.com/in/govind-maurya-637688276/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>
        </li>

        <li>
          <a href="https://github.com/Govind7088" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>
        </li>

        <li>
          <a href="/Govind Resume.pdf" download className="resume-btn">
            Resume
          </a>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;