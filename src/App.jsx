import { useEffect, useState } from 'react';
import heroImage from './assets/hero.png';
import profileImage from '../picture.png';
import './App.css';

const studentData = {
  personal: {
    name: 'Gonzales Matthew Benjamin Patdu',
    role: 'BSIT Student and Aspiring Web Developer',
    section: '3rd Year BSIT Student',
    course: 'Bachelor of Science in Information Technology',
    id: '1063-23',
    image: profileImage,
    email: 'gonzalesmatthewbenjamin@gmail.com',
    phone: '09999999999',
    github: 'https://github.com/gonzalesmatthewbenjamin11',
    intro:
      'I may not be the best yet, but I am hardworking, eager to improve, and always willing to learn more. I enjoy building projects, exploring new ideas in technology, and growing step by step through experience.',
  },
  stats: [
    { value: '3+', label: 'Practice projects completed' },
    { value: '2', label: 'Schools attended' },
    { value: '2023', label: 'Started college journey' },
  ],
  education: [
    {
      level: 'Grade 1 to Grade 12',
      school: 'Our Lady of the Abandoned Catholic School (OLACS)',
      detail:
        'Completed elementary, junior high school, and senior high school while building discipline, study habits, and interest in technology.',
      year: '2010 - 2023',
    },
    {
      level: 'College (1st Year to 3rd Year)',
      school: 'Lyceum of Alabang - Tunasan',
      detail:
        'Currently taking Bachelor of Science in Information Technology and improving my skills in programming, web development, and databases.',
      year: '2023 - Present',
    },
  ],
  skills: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'VB.NET',
    'ASP.NET',
    'MySQL',
    'SQLite',
    'Git',
    'Responsive Web Design',
  ],
  strengths: [
    'Eager to learn and improve through practice and experience',
    'Hardworking and willing to put extra effort into understanding lessons and projects',
    'Able to stay consistent and keep improving even when tasks become challenging',
  ],
  hobbies: [
    'Playing online and story-based games',
    'Watching movies and series',
    'Collecting action figures',
    'Exploring new technology content',
    'Learning through coding practice and tutorials',
  ],
  projects: [
    {
      name: 'Student Information Management System',
      type: 'Desktop Application',
      description:
        'A simple system for managing student records, including adding, editing, searching, and organizing information using a database.',
      github: 'https://github.com/gonzalesmatthewbenjamin11',
    },
    {
      name: 'Personal Portfolio Website',
      type: 'Frontend Development',
      description:
        'A responsive portfolio website built to showcase personal information, skills, projects, and achievements in a clean layout.',
      github: 'https://github.com/gonzalesmatthewbenjamin11',
    },
    {
      name: 'Login and Registration Form System',
      type: 'Web Development',
      description:
        'A beginner-friendly web project with login and registration features focused on form handling, validation, and basic user flow.',
      github: 'https://github.com/gonzalesmatthewbenjamin11',
    },
  ],
  achievements: [
    'Completed multiple academic programming projects',
    'Consistent participant in classroom and laboratory activities',
    'Improved technical skills through hands-on coding practice',
    'Successfully built beginner web and system development projects',
    'Recognized for effort, consistency, and willingness to learn',
    'Continuously developing knowledge in programming and IT fundamentals',
  ],
};

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className={`portfolio-shell ${theme}`}>
      <header className="topbar">
        <a className="brand" href="#home">
          MATTHEW
        </a>

        <nav className="topnav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
        </nav>

        <button
          className="theme-toggle"
          type="button"
          onClick={() =>
            setTheme((currentTheme) =>
              currentTheme === 'light' ? 'dark' : 'light',
            )
          }
          aria-label="Toggle theme"
        >
          <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
        </button>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-visual">
            <div className="portrait-card">
              <div className="portrait-header">
                <span>Student Profile</span>
                <span>{studentData.personal.section}</span>
              </div>

              <img
                className="portrait-image"
                src={studentData.personal.image}
                alt={studentData.personal.name}
              />

              <div className="portrait-info">
                <p>{studentData.personal.role}</p>
                <h2>{studentData.personal.name}</h2>
                <p>{studentData.personal.course}</p>
              </div>
            </div>

            <img
              className="accent-illustration"
              src={heroImage}
              alt="Abstract portfolio accent"
            />
          </div>

          <div className="hero-copy">
            <p className="eyebrow">Student Portfolio 2026</p>
            <h1>Learning with purpose, improving with every project.</h1>
            <p className="hero-text">{studentData.personal.intro}</p>

            <div className="hero-actions">
              <a className="primary-action" href="#about">
                Get to Know Me
              </a>
              <a
                className="secondary-action"
                href={studentData.personal.github}
                target="_blank"
                rel="noreferrer"
              >
                Visit My GitHub
              </a>
            </div>

            <div className="stats-grid">
              {studentData.stats.map((stat) => (
                <article key={stat.label} className="stat-card">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-grid" id="about">
          <article className="panel intro-panel">
            <p className="eyebrow">About Me</p>
            <h3>Always learning, always improving, and always ready to build.</h3>
            <p>
              I enjoy coding, exploring how applications work, and learning new
              technologies that can help me grow as an IT student. I like
              creating projects that improve my skills while also giving me
              practical experience in development.
            </p>
          </article>

          <article className="panel">
            <p className="eyebrow">Quick Info</p>
            <div className="contact-block">
              <p>Student ID</p>
              <span>{studentData.personal.id}</span>
              <p>Email</p>
              <a href={`mailto:${studentData.personal.email}`}>
                {studentData.personal.email}
              </a>
              <p>Phone</p>
              <a href={`tel:${studentData.personal.phone}`}>
                {studentData.personal.phone}
              </a>
            </div>
          </article>

          <article className="panel">
            <p className="eyebrow">Strengths</p>
            <ul className="detail-list">
              {studentData.strengths.map((strength) => (
                <li key={strength}>{strength}</li>
              ))}
            </ul>
          </article>

          <article className="panel">
            <p className="eyebrow">Skills Stack</p>
            <div className="chip-wrap">
              {studentData.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        </section>

        <section className="journey-section" id="journey">
          <div className="journey-column">
            <div className="section-heading">
              <p className="eyebrow">Education</p>
              <h3>My academic journey and development in technology.</h3>
            </div>

            <div className="timeline">
              {studentData.education.map((item) => (
                <article key={item.level} className="timeline-card">
                  <span>{item.year}</span>
                  <h4>{item.level}</h4>
                  <p>{item.school}</p>
                  <small>{item.detail}</small>
                </article>
              ))}
            </div>
          </div>

          <div className="journey-column">
            <div className="section-heading">
              <p className="eyebrow">Recognition</p>
              <h3>Small wins, steady effort, and continuous improvement.</h3>
            </div>

            <div className="achievement-list">
              {studentData.achievements.map((achievement) => (
                <article key={achievement} className="achievement-item">
                  <span className="achievement-marker" />
                  <p>{achievement}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="projects-section" id="work">
          <div className="section-heading">
            <p className="eyebrow">Selected Work</p>
            <h3>
              Simple but meaningful projects that reflect my learning and
              progress in IT.
            </h3>
          </div>

          <div className="projects-grid">
            {studentData.projects.map((project) => (
              <article key={project.name} className="project-card">
                <div className="project-meta">
                  <span>{project.type}</span>
                </div>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <a href={project.github} target="_blank" rel="noreferrer">
                  View Repository
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="about-grid" id="contact">
          <article className="panel intro-panel">
            <p className="eyebrow">Contact</p>
            <h3>Let’s connect and grow through opportunities and projects.</h3>
            <p>
              I am continuously improving my skills in development and always
              open to learning through collaboration, academic work, and
              practical experience.
            </p>
          </article>

          <article className="panel">
            <p className="eyebrow">Reach Me</p>
            <div className="contact-block">
              <p>Email</p>
              <a href={`mailto:${studentData.personal.email}`}>
                {studentData.personal.email}
              </a>
              <p>Phone</p>
              <a href={`tel:${studentData.personal.phone}`}>
                {studentData.personal.phone}
              </a>
              <p>GitHub</p>
              <a href={studentData.personal.github} target="_blank" rel="noreferrer">
                {studentData.personal.github}
              </a>
            </div>
          </article>

          <article className="panel" style={{ gridColumn: '1 / -1' }}>
            <p className="eyebrow">Beyond Coding</p>
            <h3>Interests that keep me inspired, creative, and motivated.</h3>
            <div className="chip-wrap hobby-wrap">
              {studentData.hobbies.map((hobby) => (
                <span key={hobby} className="hobby-chip">
                  {hobby}
                </span>
              ))}
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}

export default App;
