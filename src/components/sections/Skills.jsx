import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    { name: 'Python', category: 'Languages', icon: 'Py' },
    { name: 'SQL', category: 'Languages', icon: 'Sq' },
    { name: 'Tableau', category: 'Tools', icon: 'Tb' },
    { name: 'Excel', category: 'Tools', icon: 'Ex' },
    { name: 'Pandas', category: 'Libraries', icon: 'Pa' },
    { name: 'Scikit-learn', category: 'Libraries', icon: 'Sk' },
    { name: 'Data Visualization', category: 'Analytics', icon: 'Dv' },
    { name: 'EDA', category: 'Analytics', icon: 'Ed' },
  ];

  return (
    <section className="tech-stack" id="skills">
      <div className="container">
        <h2 className="section-title">Technical <span className="italic-text">Expertise.</span></h2>
        <div className="skills-grid">
          {skillCategories.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="icon-placeholder">{skill.icon}</div>
              <div className="skill-info">
                <h3 className="skill-name">{skill.name}</h3>
                <span className="skill-category">{skill.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
