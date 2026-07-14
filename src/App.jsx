const projects = [
  {
    index: "01",
    year: "2025-Present",
    title: "AI Multi-Agent Orchestration",
    type: "Autonomous, tool-using LLM pipelines",
    description:
      "A LangGraph supervisor routes work to specialized agent pods, coordinates multi-step workflows, and exposes external tools through a safe, auditable Model Context Protocol integration layer.",
    technologies: ["Python", "LangGraph", "MCP", "FastAPI", "OpenAPI"],
  },
  {
    index: "02",
    year: "2025-Present",
    title: "Linkletics",
    type: "Sports social networking platform",
    description:
      "End-to-end migration of a PHP/Laravel monolith toward Go microservices, with contract-first APIs shared across Next.js and React Native clients and independent deployment on GCP Cloud Run.",
    technologies: ["Go", "TypeScript", "PostgreSQL", "Redis", "GCP"],
  },
  {
    index: "03",
    year: "2025",
    title: "BtcTurk Trading Agent",
    type: "Autonomous 24/7 trading system",
    description:
      "A self-running portfolio agent combining RSI, MACD, and XGBoost signals, operating as a continuous daemon with Telegram notifications and control.",
    technologies: ["Python", "XGBoost", "FastAPI", "BtcTurk API"],
  },
  {
    index: "04",
    year: "2025",
    title: "EmojiTalks",
    type: "AI-powered language learning",
    description:
      "A full-stack Flutter application using Claude for adaptive stories and learner analysis across all six CEFR levels, backed by Firebase, RevenueCat subscriptions, and a custom TTS pipeline.",
    technologies: ["Flutter", "Firebase", "Claude API", "RevenueCat"],
  },
  {
    index: "05",
    year: "2023",
    title: "Embedded & Robotics",
    type: "Earlier systems work",
    description:
      "A handheld ESP32 radiation meter with ISR-driven pulse counting, plus low-cost GPS/IMU sensor fusion using Kalman filtering to achieve ±2 cm localization accuracy.",
    technologies: ["ESP32", "C/C++", "GPS/IMU", "MATLAB"],
  },
];

const capabilities = [
  {
    number: "01",
    title: "Agent systems",
    copy: "Autonomous multi-agent workflows with explicit contracts, safe tool access, and testable orchestration.",
    tools: "LangGraph · MCP · Claude API · FastAPI · pytest",
  },
  {
    number: "02",
    title: "Full-stack platforms",
    copy: "Production services and product surfaces designed as one system, from API contracts to cloud traffic.",
    tools: "Go · TypeScript · Next.js · React Native · GCP",
  },
  {
    number: "03",
    title: "Industrial & edge AI",
    copy: "Real-time computer vision and signal processing that run reliably on embedded, resource-constrained hardware.",
    tools: "PyTorch · YOLO · OpenCV · Jetson · FFT/STFT",
  },
];

const experience = [
  {
    company: "FarmaKod",
    role: "R&D Engineer - Industrial Software & AI",
    period: "2023-Present",
    detail: "AI systems, industrial computer vision, edge inference, multi-agent orchestration, and cloud platform architecture.",
  },
  {
    company: "Turali Group",
    role: "Backend Developer Intern",
    period: "2022",
    detail: "C#/.NET and MSSQL enterprise systems, MVC architecture, and database query optimization.",
  },
  {
    company: "SFS Software & ICT Consultancy",
    role: "Full-Stack Developer Intern",
    period: "2021-2022",
    detail: "Responsive web interfaces, C#/.NET backends, relational schemas, and RESTful CRUD APIs.",
  },
];

export default function App() {
  return (
    <main id="top" className="site-shell">
      <header className="nav-wrap">
        <a className="wordmark" href="#top" aria-label="Omer Sukru Varol, home">
          OSV <span>/ 2026</span>
        </a>
        <p className="nav-role">AI Systems &amp; Full-Stack Engineer</p>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="availability" href="#contact">
            Available for collaboration <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Autonomous intelligence, production systems</p>
          <h1 id="hero-title">
            Omer Sukru
            <span>Varol.</span>
          </h1>
          <div className="hero-intro">
            <p>
              I build production-grade autonomous systems spanning <strong>multi-agent AI</strong>,
              full-stack platforms, industrial computer vision, and edge inference - from embedded
              hardware to cloud-native GCP deployment.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                View projects <span aria-hidden="true">↓</span>
              </a>
              <a className="button" href="#contact">
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <aside className="metrics" aria-label="Engineering metrics">
          <div className="metric">
            <span>Experience</span>
            <strong>3<small>+ yrs</small></strong>
          </div>
          <div className="metric">
            <span>QC accuracy</span>
            <strong>95<small>%+</small></strong>
          </div>
          <div className="metric">
            <span>Edge inference</span>
            <strong>40<small> fps</small></strong>
          </div>
          <div className="metric">
            <span>Daily throughput</span>
            <strong>1K<small>+ units</small></strong>
          </div>
        </aside>
      </section>

      <section className="section work-section" id="work" aria-labelledby="work-title">
        <div className="section-label">
          <p id="work-title">Selected work</p>
          <p>Autonomous products and production systems</p>
          <p>05 / 05</p>
        </div>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-index">
                <span>{project.index}</span>
                <span>{project.year}</span>
              </div>
              <div className="project-main">
                <p>{project.type}</p>
                <h2>{project.title}</h2>
                <p className="project-description">{project.description}</p>
              </div>
              <div className="project-tech" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
              <span className="project-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="statement" id="about" aria-labelledby="about-title">
        <p className="eyebrow">From agent graph to edge device</p>
        <div className="statement-grid">
          <h2 id="about-title">I own the whole system.</h2>
          <div className="statement-copy">
            <p>
              I&apos;m an AI Systems &amp; Full-Stack Engineer with a mechatronics foundation and more
              than three years of professional experience. I design systems that operate with
              minimal human intervention and remain observable, testable, and dependable in production.
            </p>
            <p>
              My range covers LangGraph and MCP orchestration, Go and TypeScript microservices,
              GCP infrastructure, computer vision, digital signal processing, embedded hardware,
              and mobile product development.
            </p>
          </div>
        </div>
      </section>

      <section className="section capabilities" aria-labelledby="capabilities-title">
        <div className="section-label">
          <p id="capabilities-title">Capabilities</p>
          <p>One engineer, end-to-end ownership</p>
          <p>Core / 03</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article key={capability.title}>
              <span>{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.copy}</p>
              <small>{capability.tools}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" aria-labelledby="experience-title">
        <div>
          <p className="eyebrow">Professional experience</p>
          <h2 id="experience-title">Built in production.</h2>
        </div>
        <div className="experience-role">
          <p>Istanbul, Turkey</p>
          <p>2021-Present</p>
          <p>B.Sc. Mechatronics Engineering</p>
        </div>
        <div className="career-list">
          {experience.map((item) => (
            <article className="career-item" key={item.company}>
              <div>
                <h3>{item.company}</h3>
                <p>{item.role}</p>
              </div>
              <span>{item.period}</span>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="proof" aria-labelledby="proof-title">
        <div className="section-label">
          <p id="proof-title">Production evidence</p>
          <p>Measured outcomes from shipped systems</p>
          <p>04 signals</p>
        </div>
        <div className="proof-grid">
          <article><strong>&lt;150<small> ms</small></strong><p>End-to-end acoustic QC latency</p></article>
          <article><strong>10K<small>+</small></strong><p>QC test samples classified</p></article>
          <article><strong>20K<small>+</small></strong><p>Annotated vision training images</p></article>
          <article><strong>30<small>%</small></strong><p>Backend response-time reduction</p></article>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <p className="eyebrow">Building an autonomous or full-stack system?</p>
        <div className="contact-grid">
          <h2 id="contact-title">Let&apos;s make it run.</h2>
          <div className="contact-actions">
            <a href="mailto:omersukruvarol@gmail.com">
              omersukruvarol@gmail.com <span aria-hidden="true">↗</span>
            </a>
            <a href="tel:+905013519882">
              +90 501 351 9882 <span aria-hidden="true">↗</span>
            </a>
            <a href="https://linkedin.com/in/omersukruvarol" target="_blank" rel="noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href="https://github.com/omersukruvarol" target="_blank" rel="noreferrer">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a href="/OMERSUKRUVAROL_CV_2026_final.pdf" download>
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 Omer Sukru Varol</p>
        <p>Istanbul, Turkey · AI Systems &amp; Full-Stack Engineer</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}
