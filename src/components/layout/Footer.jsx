import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="brand">
            <h2 className="footer-logo">Shreya<span className="dot">.</span></h2>
            <p className="tagline">Data Analyst transforming complexity into clarity.</p>
          </div>
          <div className="contact-info">
            <h3 className="contact-title">Let's connect</h3>
            <div className="email">
              <a href="mailto:shreya.narayani2024@nst.rishihood.edu.in">shreya.narayani2024@nst.rishihood.edu.in</a>
            </div>
            <div className="socials">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">Github</a>
              <a href="#" className="social-link">Resume</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Shreya Narayani. Jharkhand, India.</p>
          <p>Built with React & Precision.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
