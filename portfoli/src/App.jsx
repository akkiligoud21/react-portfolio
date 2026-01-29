import "./App.css";

function App() {
  return (
    <div className="app">
      {/* HEADER */}
      <header className="header">
        <h1>AKKILI. MANEESH GOUD</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-text">
          <h2>Hello, I'm AKKILI. MANEESH GOUD</h2>
          <h3>Web Developer | Programmer</h3>
          <p>
            Student at Acharya Polytechnic, Bangalore (2023 - 2026) and passionate
            about web development, programming, and creative multimedia projects.
          </p>
          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>

        <div className="hero-photo">
          <img src="/mg.jpg.jpg" alt="Maneesh" />
          <a href="/maneesh-resume.docx" download className="resume-link">
            Download CV
          </a>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p>
          I am a diploma student at Acharya Polytechnic, Bangalore, focused on
          building strong foundations in programming, databases, and web
          technologies.
        </p>
        <p>
          I enjoy creating websites, working with DBMS concepts, and exploring
          multimedia and animation tools.
        </p>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <h2 className="section-title">Education</h2>
        <ul className="card-list">
          <li>
            Acharya Polytechnic, Bengaluru
            <span>Diploma (Pursuing) • 2023 - 2026</span>
          </li>
          <li>
            Afflatus Global School, Anantapur
            <span>Schooling Completed</span>
          </li>
        </ul>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>
        <ul className="card-list">
          <li>HTML, CSS</li>
          <li>Java, Python</li>
          <li>Computer Networks</li>
          <li>Database Management Systems (DBMS)</li>
        </ul>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <h2 className="section-title">Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:mouryaprasadakkili@gmail.com">
            mouryaprasadakkili@gmail.com
          </a>
        </p>
        <p>Phone: +91-8919827220</p>
        <p>Location: Bengaluru, India</p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 AKKILI. MANEESH GOUD. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
