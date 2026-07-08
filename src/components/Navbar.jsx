import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      <div className="logo">
        <h2>
          Shama <span>Dental Clinic</span>
        </h2>
      </div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>

        <li>
          <a href="#home" onClick={closeMenu}>Home</a>
        </li>

        <li>
          <a href="#about" onClick={closeMenu}>About</a>
        </li>

        <li>
          <a href="#services" onClick={closeMenu}>Services</a>
        </li>

        <li>
          <a href="#testimonials" onClick={closeMenu}>Testimonials</a>
        </li>

        <li>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </li>

        <li className="mobile-btn">
          <button className="appointment-btn">
            Book Appointment
          </button>
        </li>

      </ul>

      <button className="appointment-btn desktop-btn">
        Book Appointment
      </button>

    </nav>
  );
}

export default Navbar;