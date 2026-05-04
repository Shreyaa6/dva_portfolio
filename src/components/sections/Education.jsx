import React from 'react';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Technology (Data Science)",
      institution: "Newton School of Technology, Rishihood University",
      period: "2024 – 2028",
      grade: "Grade: 8.5/10.0"
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Mahima Vikas Higher Secondary",
      period: "2022 – 2023",
      grade: "Grade: 82%"
    },
    {
      degree: "Secondary School (Class X)",
      institution: "Sarala Birla Public School",
      period: "2019 – 2020",
      grade: "Grade: 83%"
    }
  ];

  return (
    <section className="education-section" id="education">
      <div className="container">
        <h2 className="section-title">Academic <span className="italic-text">Background.</span></h2>
        <div className="education-list">
          {educationData.map((item, index) => (
            <div key={index} className="education-item">
              <div className="edu-period">{item.period}</div>
              <div className="edu-content">
                <h3 className="edu-degree">{item.degree}</h3>
                <p className="edu-institution">{item.institution}</p>
                <span className="edu-grade">{item.grade}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
