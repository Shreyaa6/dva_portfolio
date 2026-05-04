import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="/" className="logo">
          Shreya<span className="dot">.</span>
        </a>
        <div className="links">
          <a href="#about" className="link">About</a>
          <a href="#projects" className="link">Projects</a>
          <a href="#skills" className="link">Skills</a>
          <a href="mailto:shreya.narayani2024@nst.rishihood.edu.in" className="contact-btn">Get in touch</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
