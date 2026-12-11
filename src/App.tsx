import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  Mail,
  Menu,
  Moon,
  Palette,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

type Theme = "dark" | "light";

const projects = [
  {
    number: "01",
    name: "Melodi Music",
    category: "Music Streaming Platform",
    description:
      "A music streaming web application designed to make discovering, searching, and enjoying music more personal.",
    role: "UI/UX Designer · Frontend · Backend",
    tech: ["React", "TypeScript", "Golang", "PostgreSQL"],
    color: "project-burgundy",
    link: "https://github.com/maulana-99/kelompok-9",
  },
  {
    number: "02",
    name: "FutsalBook",
    category: "Booking Platform",
    description:
      "A digital platform that simplifies futsal court reservations and helps administrators manage bookings.",
    role: "Frontend Developer",
    tech: ["React", "Vite", "Tailwind CSS", "Supabase"],
    color: "project-green",
    link: "https://github.com/nandadefrianti-cmd/final_submission_kelompok_10",
  },
  {
    number: "03",
    name: "KopiTani",
    category: "B2B Marketplace",
    description:
      "A marketplace concept connecting coffee farmers with coffee shops through a wholesale ordering platform.",
    role: "Web Developer",
    tech: ["Laravel", "PHP", "MySQL", "Blade"],
    color: "project-cream",
    link: "#contact",
  },
  {
    number: "04",
    name: "Museum Experience",
    category: "Virtual Reality",
    description:
      "An interactive virtual museum experience built to explore digital spaces and discover objects in an immersive environment.",
    role: "Academic Project",
    tech: ["Unity", "C#"],
    color: "project-dark",
    link: "#contact",
  },
];

const skillGroups = [
  {
    icon: Palette,
    title: "UI/UX Design",
    skills: ["Figma", "Wireframing", "Prototyping", "User Flow", "Design Thinking"],
  },
  {
    icon: Code2,
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "TypeScript"],
  },
  {
    icon: Database,
    title: "Backend & Database",
    skills: ["Golang", "Laravel", "Node.js", "MySQL", "PostgreSQL", "Supabase"],
  },
  {
    icon: Globe,
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "VS Code", "Canva", "CapCut"],
  },
];

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("nanda-theme");

    if (saved === "dark" || saved === "light") return saved;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("nanda-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <main>
      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          N<span>.</span>
          <span className="brand-name">NANDA DEFRIANTI</span>
        </a>

        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          {navLinks.map(([label, href]) => (
            <a href={href} key={label} onClick={closeMenu}>
              {label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title="Change theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="#contact" className="nav-cta">
            Let's Talk <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero section" id="home">
        <div className="hero-orb orb-one" />
        <div className="hero-orb orb-two" />

        <div className="hero-content">
          <div className="availability">
            <span className="availability-dot" />
            COMPUTER SCIENCE STUDENT
          </div>

          <p className="eyebrow">
            HELLO, I'M NANDA <Sparkles size={15} />
          </p>

          <h1>
            Designing
            <br />
            <span className="outline-text">Experiences</span>
            <br />
            Building <span className="accent-text">Ideas.</span>
          </h1>

          <p className="hero-description">
            I'm a Computer Science student passionate about creating meaningful
            digital experiences through UI/UX Design and Web Development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="button-primary">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <a href="#about" className="button-secondary">
              More About Me <ArrowDown size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <span>FIND ME ON</span>
            <a
              href="https://github.com/nandadefrianti-cmd"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Code2 size={18} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Globe size={18} />
            </a>
            <a href="mailto:nandadefrianti@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label label-top">
            <span>01 / CREATIVE MIND</span>
            <Sparkles size={16} />
          </div>

          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <img 
                src="/profile.jpg" 
                alt="profile-photo"
                className="Nanda Deprianti"
                />
            </div>
            <div className="portrait-sticker">
              <span>DESIGN</span>
              <span>&</span>
              <span>CODE</span>
            </div>
          </div>

          <div className="floating-card">
            <span className="floating-icon">
              <Code2 size={18} />
            </span>
            <div>
              <strong>Creative Developer</strong>
              <p>Design meets technology.</p>
            </div>
          </div>

          <div className="visual-label label-bottom">
            JAKARTA, INDONESIA <span>✳</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>
      </section>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              UI/UX DESIGN <i>✳</i> WEB DEVELOPMENT <i>✳</i> CREATIVE THINKING <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-heading">
          <span className="section-number">01 — ABOUT ME</span>
          <span className="section-caption">A LITTLE INTRODUCTION</span>
        </div>

        <div className="about-grid">
          <div>
            <h2 className="section-title">
              Curious mind,
              <br />
              <span className="accent-text">creative soul.</span>
            </h2>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I believe great digital experiences happen when creativity meets
              thoughtful technology.
            </p>
            <p>
              I'm Nanda Defrianti, a Computer Science student at Cakrawala
              University. I enjoy exploring the intersection of design and
              development, transforming ideas into digital experiences that
              are useful, intuitive, and visually engaging.
            </p>
            <p>
              From designing interfaces in Figma to developing web applications,
              I love learning new things and challenging myself through projects.
            </p>
            <a href="#contact" className="text-link">
              Let's connect <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="about-bottom">
          <div className="about-stat">
            <strong>UI/UX</strong>
            <span>DESIGN INTEREST</span>
          </div>
          <div className="about-stat">
            <strong>WEB</strong>
            <span>DEVELOPMENT</span>
          </div>
          <div className="about-stat">
            <strong>∞</strong>
            <span>WILLING TO LEARN</span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <span className="section-number">02 — MY EXPERTISE</span>
          <span className="section-caption">TOOLS & TECHNOLOGIES</span>
        </div>

        <h2 className="section-title">
          Things I love
          <br />
          <span className="accent-text">working with.</span>
        </h2>

        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <article className="skill-card glass-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={23} />
                  </span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <span className="section-number">03 — SELECTED WORKS</span>
          <span className="section-caption">ACADEMIC & PERSONAL PROJECTS</span>
        </div>

        <div className="projects-heading">
          <h2 className="section-title">
            Ideas into
            <br />
            <span className="accent-text">reality.</span>
          </h2>
          <p>
            A collection of projects, experiments, and experiences I've
            explored throughout my learning journey.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className={`project-preview ${project.color}`}>
                <span className="project-number">
                  {project.number} / PROJECT
                </span>
                <div className="project-art">
                  <span className="project-art-symbol">
                    {project.number === "01"
                      ? "♫"
                      : project.number === "02"
                        ? "⚽"
                        : project.number === "03"
                          ? "☕"
                          : "◈"}
                  </span>
                  <span className="project-art-name">{project.name}</span>
                </div>
                <a
                  href={project.link}
                  target={project.link.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="project-open"
                  aria-label={`View ${project.name}`}
                >
                  <ArrowUpRight size={22} />
                </a>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <span className="project-role">{project.role}</span>
                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="project-link"
                  target={project.link.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  Explore Project <ArrowUpRight size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section education-section">
        <div className="section-heading">
          <span className="section-number">04 — MY JOURNEY</span>
          <span className="section-caption">EDUCATION & LEARNING</span>
        </div>

        <h2 className="section-title">
          Always learning,
          <br />
          <span className="accent-text">always growing.</span>
        </h2>

        <div className="timeline">
          <article className="timeline-item">
            <span className="timeline-dot" />
            <span className="timeline-date">EDUCATION</span>
            <div>
              <h3>Cakrawala University</h3>
              <p>Computer Science</p>
              <span>Academic journey</span>
            </div>
          </article>
          <article className="timeline-item">
            <span className="timeline-dot" />
            <span className="timeline-date">TRAINING</span>
            <div>
              <h3>AI Agent for Programming</h3>
              <p>Hacktiv8 × IBM SkillsBuild</p>
              <span>Professional learning experience</span>
            </div>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="contact-decoration">
          <Sparkles size={35} />
        </div>
        <span className="section-number">05 — GET IN TOUCH</span>

        <p className="eyebrow">HAVE AN IDEA IN MIND?</p>
        <h2>
          Let's create
          <br />
          something <span className="contact-highlight">meaningful.</span>
        </h2>
        <p className="contact-description">
          Have a project, opportunity, or just want to say hello?
          My inbox is always open.
        </p>

        <a
          href="mailto:nandadefrianti@gmail.com"
          className="button-primary contact-button"
        >
          Say Hello <ArrowUpRight size={19} />
        </a>

        <div className="contact-socials">
          <a
            href="https://github.com/nandadefrianti-cmd"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={19} /> GitHub
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <Globe size={19} /> LinkedIn
          </a>
          <a href="mailto:nandadefrianti@gmail.com">
            <Mail size={19} /> Email
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-brand">
          NANDA<span>.</span>
        </a>
        <p>Designed & developed with curiosity by Nanda Defrianti.</p>
        <a href="#home" className="back-top">
          BACK TO TOP <ArrowDownRight size={16} />
        </a>
      </footer>
    </main>
  );
}

export default App;
