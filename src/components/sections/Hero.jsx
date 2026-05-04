import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="about">
      <div className="container">
        <div className="hero-content">
          <div className="pretitle">Data Analyst & Viz Expert</div>
          <h1 className="hero-title">
            Shreya <span className="italic">Narayani.</span>
          </h1>
          <p className="hero-description">
            I transform raw datasets into actionable business insights. Focused on data cleaning, 
            exploratory analysis, and building interactive dashboards that uncover meaningful trends.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="primary-btn">View Projects</a>
            <a href="mailto:shreya.narayani2024@nst.rishihood.edu.in" className="secondary-btn">Let's Talk</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
