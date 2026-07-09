import "./App.css";

function App() {
  return (
    <div>
      <nav>
        <h1>Varsha Somvanshi</h1>
      </nav>

      <section className="hero">
        <h2>MERN Stack Developer</h2>
        <p>
          Building responsive and scalable web applications using React.js,
          Node.js, Express.js and MongoDB.
        </p>

        <button>Download Resume</button>
      </section>

      <section>
        <h2>About Me</h2>
        <p>
          MERN Stack Developer with hands-on experience in developing
          full-stack web applications, REST APIs, JWT Authentication,
          and responsive user interfaces.
        </p>
      </section>

      <section>
        <h2>Skills</h2>

        <div className="skills">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
          <span>JavaScript</span>
          <span>TypeScript</span>
          <span>HTML5</span>
          <span>CSS3</span>
          <span>Git</span>
          <span>GitHub</span>
           </div>
      </section>

      <section>
        <h2>Projects</h2>

        <div className="projects">
          <div className="card">
            <h3>🍔 Online Food Ordering System</h3>
            <p>
              Full Stack MERN application with JWT Authentication,
              Cart Management and Order Processing.
            </p>
          </div>

          <div className="card">
            <h3>🤖 AI Chatbot Application</h3>
            <p>
              AI-powered chatbot with real-time interaction,
              API integration and responsive UI.
            </p>
          </div>

          <div className="card">
            <h3>🏥 Hospital Management System</h3>
            <p>
              Appointment scheduling, patient management,
              PDF generation and secure authentication.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h2>Experience</h2>

        <div className="card">
          <h3>MERN Stack Developer</h3>
          <p>Techubator Pvt Ltd | 2024 - Present</p>
          <p>
            Developed full-stack applications using React.js, Node.js,
            Express.js and MongoDB.
          </p>
        </div>
      </section>

      <section>
        <h2>Contact Me</h2>

        <p>Email: varshasomvanshi1107@gmail.com</p>

        <p>
          LinkedIn:
          <a
            href="https://www.linkedin.com/in/varsha-somvanshi"
            target="_blank"
            rel="noreferrer"
          >
            {" "}View Profile
          </a>
        </p>

        <p>
          GitHub:
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            {" "}Visit GitHub
          </a>
        </p>
      </section>
    </div>
  );
}

export default App;