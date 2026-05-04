import { ArrowRight, Code, Database, Layout, Terminal } from 'lucide-react';
import './Home.css';

const Home = () => {
  const skills = [
    { name: 'Frontend Development', icon: <Layout size={32} />, desc: 'React, Vue, Tailwind CSS, Framer Motion' },
    { name: 'Data Visualization', icon: <Database size={32} />, desc: 'D3.js, Chart.js, Tableau, Data Storytelling' },
    { name: 'Backend Integration', icon: <Terminal size={32} />, desc: 'Node.js, Express, Python, SQL/NoSQL' },
    { name: 'System Architecture', icon: <Code size={32} />, desc: 'API Design, Microservices, Cloud Deployment' },
  ];

  const projects = [
    {
      title: 'Global Climate Tracker',
      category: 'Data Visualization',
      desc: 'Interactive 3D globe visualizing historical climate data using D3.js and WebGL.',
      tags: ['React', 'D3.js', 'WebGL'],
      image: 'https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Neon Finance Dashboard',
      category: 'Web Application',
      desc: 'High-performance cryptocurrency tracking dashboard with real-time WebSocket data.',
      tags: ['React', 'TypeScript', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1641332840742-127e8a93ef07?q=80&w=800&auto=format&fit=crop'
    },
    {
      title: 'Neural Network Visualizer',
      category: 'Analytics',
      desc: 'Tool to visually construct and monitor neural network training processes.',
      tags: ['Python', 'Vue.js', 'TensorFlow'],
      image: 'https://images.unsplash.com/photo-1620825937374-87fc1d62c979?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge glass-panel">
              <span className="live-dot"></span> Available for new opportunities
            </div>
            <h1 className="hero-title">
              Hi, I'm <span className="accent-gradient">Shreya.</span><br />
              Data & Vision <br/>
              <span className="text-outline">Architect.</span>
            </h1>
            <p className="hero-subtitle">
              Transforming complex data into beautiful, intuitive, and performant digital experiences. 
              Bridging the gap between raw analytics and human-centered design.
            </p>
            <div className="hero-actions">
              <button className="btn btn-primary">
                View My Work <ArrowRight size={18} />
              </button>
              <button className="btn btn-secondary">
                Contact Me
              </button>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="glow-orb orb-1"></div>
            <div className="glow-orb orb-2"></div>
            <div className="glass-panel visual-card">
               <div className="code-mockup">
                 <div className="dots"><span></span><span></span><span></span></div>
                 <pre><code>
<span className="keyword">const</span> <span className="variable">developer</span> = {'{'}
  name: <span className="string">'Shreya Narayani'</span>,
  role: <span className="string">'Data Visualization Analyst'</span>,
  passion: <span className="string">'Building aesthetic UIs'</span>,
  status: <span className="string">'Ready to build'</span>
{'}'};

<span className="function">render</span>(developer);
                 </code></pre>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <div className="section-header">
            <h2>Core <span className="accent-gradient">Expertise</span></h2>
            <p>The technologies and disciplines I use to bring ideas to life.</p>
          </div>
          
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card glass-panel" key={index}>
                <div className="skill-icon">{skill.icon}</div>
                <h3>{skill.name}</h3>
                <p>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured <span className="accent-gradient">Projects</span></h2>
            <p>A selection of my recent work in development and data visualization.</p>
          </div>
          
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div className="project-card glass-panel" key={index}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="project-overlay">
                    <button className="btn btn-icon"><ArrowRight size={20} /></button>
                  </div>
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.desc}</p>
                  <div className="project-tags">
                    {project.tags.map(tag => (
                      <span className="tag" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Call to Action */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card glass-panel">
            <h2>Ready to start your next project?</h2>
            <p>Let's collaborate to build something extraordinary together.</p>
            <button className="btn btn-primary lg">
              Get In Touch <Mail size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
