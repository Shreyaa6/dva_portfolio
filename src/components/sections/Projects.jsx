import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "DataCron Automotive Dashboard",
      description: "Interactive web-based dashboard for automotive data quality audits, enabling real-time visual inspection of data health across multiple attributes.",
      tags: ["React", "Python", "Recharts", "Vite"],
      highlights: [
        "Built a multi-domain data quality audit framework",
        "Implemented Python-based cleaning pipeline",
        "Resolved 1,600+ data quality issues",
        "Integrated natural language-based query handling"
      ],
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Healthcare Patient Readmission Intelligence",
      description: "Machine learning pipeline to predict hospital patient readmission risk, making clinical insights accessible via Tableau dashboards.",
      tags: ["Python", "Scikit-learn", "Tableau", "Pandas"],
      highlights: [
        "Developed end-to-end ML prediction pipeline",
        "Performed complex clinical feature engineering",
        "Optimized Random Forest & Gradient Boosting models",
        "Built interactive Tableau trend dashboards"
      ],
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title">Case <span className="italic-text">Studies.</span></h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="image-container">
                <img src={project.image} alt={project.title} className="project-image" />
                <div className="image-overlay">
                  <a href="#" className="view-link">View Github</a>
                </div>
              </div>
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="project-tag">{tag}</span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="highlights">
                  <h4 className="highlights-title">Key Achievements</h4>
                  <ul>
                    {project.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
