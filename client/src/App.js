import React, { useState } from 'react';
import './App.css';

function App() {
  const [section, setSection] = useState('Home');

  return (
    <div className="App">
      <nav className="App-nav">
        <button onClick={() => setSection('Home')}>Home</button>
        <button onClick={() => setSection('About')}>About</button>
        <button onClick={() => setSection('Projects')}>Projects</button>
        <button onClick={() => setSection('Achievements')}>Achievements</button>
        <button onClick={() => setSection('Contact')}>Contact</button>
      </nav>
      <main className="App-main">
        {section === 'Home' && <Home />}
        {section === 'About' && <About />}
        {section === 'Projects' && <Projects />}
        {section === 'Achievements' && <Achievements />}
        {section === 'Contact' && <Contact />}
      </main>
    </div>
  );
}

function Home() {
  return (
    <section>
      <h1>Welcome to My Portfolio</h1>
      <p>Hello! I'm <b>Shrey Patel</b>, a passionate Full Stack Developer specializing in React, Node.js, and modern web technologies. Explore my work and experience below!</p>
    </section>
  );
}

function About() {
  return (
    <section className="about-section">
      <h1>About Me</h1>
      <div className="skills-list">
        <span className="skill-item">💻 JavaScript (ES6+), TypeScript</span>
        <span className="skill-item">⚛️ React.js, Redux, Next.js</span>
        <span className="skill-item">🖥️ Node.js, Express.js</span>
        <span className="skill-item">🗄️ MongoDB, MySQL</span>
        <span className="skill-item">🌐 HTML5, CSS3, SASS</span>
        <span className="skill-item">🔗 REST APIs, GraphQL</span>
        <span className="skill-item">🔧 Git, Docker, CI/CD</span>
      </div>
      <h2>Experience</h2>
      <div className="timeline">
        <div className="timeline-item"><b>Frontend Developer</b> at TechCorp (2022–Present)</div>
        <div className="timeline-item"><b>Web Developer</b> at Webify Solutions (2020–2022)</div>
      </div>
      <h2>Education</h2>
      <div className="timeline">
        <div className="timeline-item">B.Sc. in Computer Science, University of Example (2016–2020)</div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section>
      <h1>Projects</h1>
      <div className="projects-grid">
        <ProjectCard title="Portfolio Website" desc="A personal portfolio built with React and Node.js." link="#" />
        <ProjectCard title="E-commerce Platform" desc="Full-featured e-commerce site using MERN stack." link="#" />
        <ProjectCard title="Blog API" desc="RESTful API for a blogging platform with authentication." link="#" />
      </div>
    </section>
  );
}

function ProjectCard({ title, desc, link }) {
  return (
    <div className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>
    </div>
  );
}

function Achievements() {
  return (
    <section>
      <h1>Achievements</h1>
      <ul>
        <li>Winner, Hackathon 2023 – Best Web App</li>
        <li>Certified React Developer – Example Institute</li>
        <li>Employee of the Month – TechCorp, March 2023</li>
      </ul>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus(null);
    try {
      const res = await fetch('http://localhost:3001/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('Message sent successfully!');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus(data.error || 'Something went wrong.');
      }
    } catch (err) {
      setStatus('Network error.');
    }
  };

  return (
    <section>
      <h1>Contact</h1>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input name="name" type="text" placeholder="Your Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
        <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required />
        <button type="submit">Send Message</button>
      </form>
      {status && <p style={{marginTop: '1rem', color: '#61dafb'}}>{status}</p>}
    </section>
  );
}

export default App;
