import React, { useState } from 'react';
import './App.css';

function App() {
  const [section, setSection] = useState('Home');

  return (
    <div className="App">
      <nav className="App-nav">
        <div className="nav-left">My Portfolio</div>
        <div className="nav-right">
          <button onClick={() => setSection('Home')}>Home</button>
          <button onClick={() => setSection('About')}>About</button>
          <button onClick={() => setSection('Projects')}>Projects</button>
          <button onClick={() => setSection('Achievements')}>Achievements</button>
          <button onClick={() => setSection('Contact')}>Contact</button>
        </div>
      </nav>
      <main className="App-main">
        {section === 'Home' && <Home onNavigate={setSection} />}
        {section === 'About' && <About />}
        {section === 'Projects' && <Projects />}
        {section === 'Achievements' && <Achievements />}
        {section === 'Contact' && <Contact />}
      </main>
      <footer className="App-footer">
        <div>© 2025 My Portfolio. All rights reserved.</div>
        <div>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a> |
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer"> GitHub</a>
        </div>
      </footer>
    </div>
  );
}

function Home({ onNavigate }) {
  const [imgSrc, setImgSrc] = useState(process.env.PUBLIC_URL + '/profile.jpg');
  const fallbacks = [
    process.env.PUBLIC_URL + '/profile.png',
    process.env.PUBLIC_URL + '/profile.jpeg',
    process.env.PUBLIC_URL + '/logo512.png'
  ];
  let fallbackIndex = 0;

  const handleImgError = (e) => {
    if (fallbackIndex < fallbacks.length) {
      e.currentTarget.src = fallbacks[fallbackIndex++];
    }
  };

  return (
    <section className="home-section">
      <div className="home-container">
        <div className="home-image">
          <img src={imgSrc} onError={handleImgError} alt="Profile" className="profile-img" />
        </div>
        <div className="home-content">
          <h1>Hi, I'm Shrey Patel</h1>
          <h2 className="home-title">Web Developer & Tech Enthusiast</h2>
          <p className="home-desc">
            I'm a passionate web developer currently pursuing my B.Tech degree at CHARUSAT University. I love creating beautiful and functional web applications that make a difference.<br /><br />
            With expertise in modern web technologies and a keen eye for design, I strive to build applications that are both powerful and user-friendly.
          </p>
          <div className="home-socials">
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="social-link linkedin">LinkedIn</a>
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="social-link github">GitHub</a>
          </div>
          <div className="home-actions">
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Projects'); }} className="btn btn-primary">View My Work</a>
            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('Contact'); }} className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section">
      <h1>About Me</h1>
      <div className="about-container">
        <div className="about-column">
          <h2>Education</h2>
          <div className="about-card">
            <h3>CHARUSAT University</h3>
            <p>B.Tech in Computer Science</p>
          </div>
        </div>
        <div className="about-column">
          <h2>Skills</h2>
          <div className="about-card">
            <div className="skills-grid">
              <span className="skill-tag">React.js</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">HTML/CSS</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">MongoDB</span>
              <span className="skill-tag">Git</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects">
      <h1>My Projects</h1>
      <div className="project-detailed-grid">
        <div className="project-detailed-card">
          <div className="project-header">
            <span className="emoji">🔒</span>
            <h2>Pylock - Advanced Password Manager</h2>
          </div>
          <p>
            A secure web application for managing and storing passwords with
            advanced security features.
          </p>
          <h3>Key Features:</h3>
          <ul className="feature-list">
            <li>Secure password storage and retrieval</li>
            <li>Password generation with customizable criteria</li>
            <li>Two-factor authentication (2FA)</li>
            <li>Encrypted data storage</li>
            <li>User-friendly interface</li>
          </ul>
          <h4>Technologies:</h4>
          <div className="tags">
            {['React.js','Node.js','MongoDB','Express.js','JWT Authentication'].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <a className="btn btn-primary" href="#" rel="noreferrer">View Project</a>
        </div>

        <div className="project-detailed-card">
          <div className="project-header">
            <span className="emoji">♟️</span>
            <h2>Chess Game</h2>
          </div>
          <p>
            A sophisticated chess game application that brings the classic game to life
            with modern features and cross-platform compatibility.
          </p>
          <h3>Key Features:</h3>
          <ul className="feature-list">
            <li>Complete implementation of chess rules and special moves</li>
            <li>Real-time game state synchronization</li>
            <li>Cross-platform support (Android & iOS)</li>
            <li>Intuitive drag-and-drop piece movement</li>
            <li>Move validation and illegal move highlighting</li>
            <li>Multiplayer support with real-time updates</li>
            <li>Customizable board themes and piece designs</li>
          </ul>
          <h4>Technologies:</h4>
          <div className="tags">
            {['Java','Flutter','Dart','Android Studio','WebSocket','Local Storage'].map(t => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <a className="btn btn-primary" href="#" rel="noreferrer">View Project</a>
        </div>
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
    <section id="achievements">
      <h1>Certifications & Achievements</h1>
      <div style={{
        background: '#fff',
        borderRadius: '14px',
        boxShadow: '0 8px 32px rgba(25,118,210,0.10)',
        padding: '1.2rem 1.2rem',
        marginTop: '1.2rem'
      }}>
        <h2 style={{color:'#1976d2', textAlign:'left', margin:'0 0 0.8rem 0'}}>NPTEL Certification</h2>
        <div className="achievements-grid">
          <AchievementCard
            title="Data Structures and Algorithms using Java"
            issuer="NPTEL"
            date="2024"
          />
          <AchievementCard
            title="Database Management Systems"
            issuer="NPTEL"
            date="2024"
          />
        </div>
      </div>
    </section>
  );
}

function AchievementCard({ title, issuer, date, link }) {
  return (
    <div className="achievement-card">
      <h3>{title}</h3>
      <p className="issuer">{issuer}</p>
      <p className="date">{date}</p>
      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="cert-link">View Certificate</a>
      )}
    </div>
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
      const res = await fetch('http://localhost:5001/contact', {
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
    <section id="contact">
      <h1>Contact Me</h1>
      <div className="contact-cards">
        <div className="contact-info-card">
          <h2>Get in Touch</h2>
          <div className="info-block">
            <strong>Email</strong>
            <p><a href="mailto:patelshrey3124@gmail.com">patelshrey3124@gmail.com</a></p>
          </div>
          <div className="info-block">
            <strong>Location</strong>
            <p>Gujarat, India</p>
          </div>
          <div className="info-block">
            <strong>Social Links</strong>
            <p>
              <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">LinkedIn</a> &nbsp;
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer">GitHub</a>
            </p>
          </div>
        </div>
        <div className="contact-form-card">
          <h2>Send a Message</h2>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input name="name" type="text" placeholder="Your Name" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Your Email" value={form.email} onChange={handleChange} required />
            <textarea name="message" placeholder="Your Message" value={form.message} onChange={handleChange} required />
            <button type="submit">Send Message</button>
          </form>
          {status && <p style={{marginTop: '1rem', color: '#1976d2'}}>{status}</p>}
        </div>
      </div>
    </section>
  );
}

export default App;
