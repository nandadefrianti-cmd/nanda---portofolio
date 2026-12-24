import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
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
type Language = "id" | "en";

type Project = {
  title: string;
  category: string;
  description: string;
  stack: string[];
  link?: string;
  github?: string;
  image?: string;
};

const translations = {
  id: {
    nav: ["Tentang", "Keahlian", "Proyek", "Sertifikat", "Kontak"],
    welcomeEyebrow: "SELAMAT DATANG DI PORTOFOLIO SAYA",
    welcomeTitle: "Halo, saya Nanda.",
    welcomeDescription:
      "Mahasiswa Ilmu Komputer yang senang menggabungkan desain dan teknologi.",
    welcomeButton: "Jelajahi Portofolio",
    availability: "MAHASISWA ILMU KOMPUTER",
    heroEyebrow: "HALO, SAYA NANDA DEFRIANTI",
    heroTitle: "Pikiran kreatif,",
    heroAccent: "developer yang selalu ingin tahu.",
    heroDescription:
      "Saya mahasiswa Ilmu Komputer yang tertarik pada frontend development dan desain UI/UX. Saya senang mengubah ide menjadi pengalaman digital yang menarik, fungsional, dan bermakna.",
    explore: "Lihat Karya Saya",
    connect: "Mari Terhubung",
    alwaysLearning: "Selalu Belajar",
    openOpportunities: "Terbuka untuk Kesempatan",
    based: "BERDOMISILI DI INDONESIA",
    photoCaption: "Desain bertemu teknologi.",
    scroll: "GULIR UNTUK MENJELAJAHI",
    marquee: [
      "PENGEMBANGAN FRONTEND",
      "DESAIN UI/UX",
      "TEKNOLOGI KREATIF",
      "TERUS BELAJAR",
    ],
    aboutLabel: "01 — KENALI SAYA",
    aboutTitle: "Sedikit cerita",
    aboutAccent: "tentang saya.",
    aboutLead:
      "Saya mahasiswa Ilmu Komputer yang senang mengeksplorasi perpaduan antara desain, teknologi, dan pemecahan masalah.",
    aboutParagraph1:
      "Melalui proyek akademik dan pengalaman kolaborasi, saya telah mempelajari web development, desain UI/UX, database, dan virtual reality. Pengalaman tersebut membantu saya memahami bagaimana sebuah ide dapat diwujudkan menjadi produk digital yang bermanfaat.",
    aboutParagraph2:
      "Saya senang mempelajari teknologi baru, mencoba berbagai pendekatan, dan bekerja sama untuk membangun pengalaman yang lebih baik. Saat ini saya berfokus meningkatkan kemampuan frontend development sekaligus terus berkembang sebagai developer.",
    facts: ["Semester Kuliah", "Ilmu Komputer", "Hal untuk Dipelajari"],
    skillsLabel: "02 — KEMAMPUAN SAYA",
    skillsTitle: "Tools &",
    skillsAccent: "Teknologi.",
    skillsDescription:
      "Teknologi dan tools yang telah saya pelajari melalui proses belajar dan proyek akademik.",
    projectsLabel: "03 — KARYA PILIHAN",
    projectsTitle: "Hal yang telah",
    projectsAccent: "saya buat.",
    projectsDescription:
      "Kumpulan proyek akademik, eksperimen, dan berbagai hal yang telah saya pelajari.",
    projectCount: "proyek",
    projectFooter: "PROYEK AKADEMIK / PERSONAL",
    projectNumber: "PROYEK",
    certificatesLabel: "04 — PERJALANAN BELAJAR",
    certificatesTitle: "Belajar tidak pernah",
    certificatesAccent: "berhenti.",
    certificatesDescription:
      "Pelatihan dan pengalaman belajar yang mendukung perkembangan saya.",
    training: "PROGRAM PELATIHAN",
    onlineLearning: "PEMBELAJARAN ONLINE",
    trainingDuration: "Pelatihan tiga hari · 2026",
    courseraDescription: "Pembelajaran profesional dan kursus online",
    courseraDetail: "Tambahkan judul kursus dan tautan sertifikat di sini.",
    educationLabel: "05 — PENDIDIKAN",
    educationTitle: "Latar belakang",
    educationAccent: "akademik saya.",
    educationStatus: "Mahasiswa S1 · Semester 3",
    contactLabel: "06 — MARI TERHUBUNG",
    contactTitle: "Punya ide?",
    contactAccent: "Mari wujudkan bersama.",
    contactDescription:
      "Saya selalu terbuka untuk belajar, berkolaborasi, dan menjelajahi peluang baru. Jangan ragu untuk menghubungi saya!",
    contactButton: "Hubungi Saya",
    backToTop: "KEMBALI KE ATAS",
    footer: "Dirancang & dikembangkan oleh Nanda Defrianti © 2026",
    categories: [
      "Pengembangan Web",
      "Desain UI/UX",
      "VR & Pengembangan Game",
      "Proyek Lainnya",
    ],
    categoryNames: {
      "Web Development": "Pengembangan Web",
      "UI/UX Design": "Desain UI/UX",
      "VR & Game Development": "VR & Pengembangan Game",
      "Other Projects": "Proyek Lainnya",
    },
    projectDescriptions: {
      "Melodi Music":
        "Aplikasi streaming musik dengan fitur menjelajahi lagu, mengelola lagu favorit, dan melihat profil pengguna.",
      FutsalBook:
        "Platform pemesanan lapangan futsal yang membantu pengguna menemukan jadwal tersedia dan mengelola pemesanan.",
      KopiTani:
        "Platform berbasis web yang menghubungkan petani kopi dengan kedai kopi melalui konsep bisnis ke bisnis.",
      "Pajak Kilat":
        "Konsep aplikasi layanan pajak dengan alur pengguna yang jelas, riwayat pembayaran, dan pengalaman profil pengguna.",
      "Eco Guard":
        "Konsep aplikasi lingkungan dengan fitur poin reward, statistik lingkungan, dan pengelolaan akun.",
      TransMate:
        "Proyek desain berpusat pada pengguna untuk meningkatkan pengalaman layanan transportasi.",
      "Museum Experience":
        "Pengalaman museum virtual reality yang dirancang agar pengunjung dapat menjelajahi pameran secara interaktif.",
      "VR Inventory Grid World":
        "Proyek virtual reality yang mengeksplorasi interaksi objek dan pengelolaan inventaris dalam lingkungan 3D.",
      "School Network Simulation":
        "Simulasi jaringan komputer untuk lingkungan sekolah, termasuk perangkat jaringan dan konfigurasi konektivitas.",
      "AI Agent Workflow":
        "Alur kerja AI Agent yang dibuat selama pelatihan IBM dan Hacktiv8 menggunakan otomatisasi dan integrasi database.",
    },
  },
  en: {
    nav: ["About", "Skills", "Projects", "Certificates", "Contact"],
    welcomeEyebrow: "WELCOME TO MY PORTFOLIO",
    welcomeTitle: "Hello, I'm Nanda.",
    welcomeDescription:
      "A Computer Science student who enjoys combining design and technology.",
    welcomeButton: "Explore Portfolio",
    availability: "COMPUTER SCIENCE STUDENT",
    heroEyebrow: "HELLO, I'M NANDA DEFRIANTI",
    heroTitle: "Creative mind,",
    heroAccent: "curious developer.",
    heroDescription:
      "I'm a Computer Science student interested in frontend development and UI/UX design. I enjoy turning ideas into meaningful, functional, and engaging digital experiences.",
    explore: "Explore My Work",
    connect: "Let's Connect",
    alwaysLearning: "Always Learning",
    openOpportunities: "Open to Opportunities",
    based: "BASED IN INDONESIA",
    photoCaption: "Design meets technology.",
    scroll: "SCROLL TO EXPLORE",
    marquee: [
      "FRONTEND DEVELOPMENT",
      "UI/UX DESIGN",
      "CREATIVE TECHNOLOGY",
      "CONTINUOUS LEARNING",
    ],
    aboutLabel: "01 — GET TO KNOW ME",
    aboutTitle: "A little bit",
    aboutAccent: "about me.",
    aboutLead:
      "I'm a Computer Science student who loves exploring the intersection of design, technology, and problem-solving.",
    aboutParagraph1:
      "Through academic projects and collaborative experiences, I have explored web development, UI/UX design, databases, and virtual reality. These experiences help me understand how ideas can be transformed into useful digital products.",
    aboutParagraph2:
      "I enjoy learning new technologies, experimenting with different approaches, and working with people to build better experiences. I'm currently focusing on improving my frontend development skills while continuing to grow as a developer.",
    facts: ["University Semester", "Computer Science", "Things to Learn"],
    skillsLabel: "02 — WHAT I WORK WITH",
    skillsTitle: "Tools &",
    skillsAccent: "technologies.",
    skillsDescription:
      "Technologies and tools I've explored through learning and academic projects.",
    projectsLabel: "03 — SELECTED WORK",
    projectsTitle: "Things I've",
    projectsAccent: "created.",
    projectsDescription:
      "A collection of academic projects, experiments, and things I've learned along the way.",
    projectCount: "projects",
    projectFooter: "ACADEMIC / PERSONAL PROJECT",
    projectNumber: "PROJECT",
    certificatesLabel: "04 — LEARNING JOURNEY",
    certificatesTitle: "Learning never",
    certificatesAccent: "stops.",
    certificatesDescription:
      "Training and learning experiences that support my growth.",
    training: "TRAINING PROGRAM",
    onlineLearning: "ONLINE LEARNING",
    trainingDuration: "Three-day training · 2026",
    courseraDescription: "Professional learning and online courses",
    courseraDetail: "Add your course title and certificate link here.",
    educationLabel: "05 — EDUCATION",
    educationTitle: "My academic",
    educationAccent: "background.",
    educationStatus: "Undergraduate Student · Semester 3",
    contactLabel: "06 — LET'S CONNECT",
    contactTitle: "Have an idea?",
    contactAccent: "Let's make it happen.",
    contactDescription:
      "I'm always open to learning, collaborating, and exploring new opportunities. Feel free to reach out!",
    contactButton: "Say Hello",
    backToTop: "BACK TO TOP",
    footer: "Designed & built by Nanda Defrianti © 2026",
    categories: [
      "Web Development",
      "UI/UX Design",
      "VR & Game Development",
      "Other Projects",
    ],
    categoryNames: {
      "Web Development": "Web Development",
      "UI/UX Design": "UI/UX Design",
      "VR & Game Development": "VR & Game Development",
      "Other Projects": "Other Projects",
    },
    projectDescriptions: {
      "Melodi Music":
        "A music streaming web application with features for exploring songs, managing likes, and viewing user profiles.",
      FutsalBook:
        "A futsal court booking platform that helps users find available schedules and manage their bookings.",
      KopiTani:
        "A web-based platform connecting coffee farmers with coffee shops through a business-to-business concept.",
      "Pajak Kilat":
        "A tax service application concept focused on a clear user flow, payment history, and user profile experience.",
      "Eco Guard":
        "An environmental application concept featuring reward points, environmental statistics, and account management.",
      TransMate:
        "A user-centered design project focused on improving the experience of a transportation-related service.",
      "Museum Experience":
        "A virtual reality museum experience designed to make exploring exhibits more interactive.",
      "VR Inventory Grid World":
        "A virtual reality project exploring object interaction and inventory management in a 3D environment.",
      "School Network Simulation":
        "A computer network simulation for a school environment, including network devices and connectivity configuration.",
      "AI Agent Workflow":
        "An AI agent workflow built during an IBM and Hacktiv8 training program using automation and database integration.",
    },
  },
};

const projects: Project[] = [
  {
    title: "Melodi Music",
    category: "Web Development",
    description: "",
    stack: ["React", "TypeScript", "Tailwind", "Golang", "PostgreSQL"],
    image: "/projects/melodi-music.png",
    link: "https://kelompok-9-green.vercel.app",
    github: "https://github.com/maulana-99/kelompok-9",
  },
  {
    title: "FutsalBook",
    category: "Web Development",
    description: "",
    stack: ["React", "Vite", "Tailwind", "Supabase"],
    image: "/projects/futsalbook.png",
    link: "https://futsal-book-web-app-b7qq.vercel.app/",
    github:
      "https://github.com/nandadefrianti-cmd/final_submission_kelompok_10",
  },
  {
    title: "KopiTani",
    category: "Web Development",
    description: "",
    stack: ["Laravel", "PHP", "MySQL", "Blade"],
    image: "/projects/kopitani.png",
    link: "https://kopitani.ethiodeploy.app/",
    github: "https://github.com/nandadefrianti-cmd/kopitani.git",
  },
  {
    title: "Menu Planer",
    category: "Web Development",
    description: "",
    stack: ["HTML", "CSS", "JAVASCRIPT"],
    image: "/projects/menu-planer.png",
    link: "https://kopitani.ethiodeploy.app/",
    github: "https://github.com/faridraka/wcd-tubes.git",
  },
  {
    title: "Pajak Kilat",
    category: "UI/UX Design",
    description: "",
    stack: ["Figma", "UI Design", "Prototyping"],
    image: "/projects/ui-ux/pajak-kilat.png",
  },
  {
    title: "Puma Speedcat",
    category: "UI/UX Design",
    description:
      "A promotional product design showcasing Puma Speedcat with modern typography, product details, and visual storytelling.",
    stack: ["Figma", "Visual Design", "Typography", "Product Design"],
    image: "/projects/ui-ux/puma-speedcat.png",
    link: "https://www.figma.com/design/ibX0tBr69jZTuT51TnDYJd/Poster_sepatu?node-id=9-251&t=vaN3VnzjW7zJqiMr-1",
  },
  {
    title: "TransMate",
    category: "UI/UX Design",
    description: "",
    stack: ["Figma", "Human-Centered Design"],
    image: "/projects/ui-ux/transmate.png",
    link: "https://www.figma.com/design/AO5lngxiaA4DpDAJE25VqI/Untitled?node-id=20-427&t=vaN3VnzjW7zJqiMr-1",
  },
  {
    title: "Museum Experience",
    category: "VR & Game Development",
    description: "",
    stack: ["Unity", "C#", "Virtual Reality"],
    github: "https://github.com/Salwahf-awa/UAS_MUSEUM.git",
    link: "",
  },
  {
    title: "VR Inventory Grid World",
    category: "VR & Game Development",
    description: "",
    stack: ["Unity", "C#", "VR"],
    image: "/projects/VR & Game/iventori-grid.png",
    github: "https://github.com/Salwahf-awa/VR-PROJECT-UTS_INVENTORY.git",
    link: "https://salwahf-awa.itch.io/vr01-uts-mahasigma",
  },
  {
    title: "School Network Simulation",
    category: "Other Projects",
    description: "",
    stack: ["Cisco Packet Tracer", "Networking"],
  },
  {
    title: "AI Agent Workflow",
    category: "Other Projects",
    description: "",
    stack: ["n8n", "Supabase", "Telegram"],
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      ["HTML5", "html5"],
      ["CSS3", "css3"],
      ["JavaScript", "javascript"],
      ["TypeScript", "typescript"],
      ["React", "react"],
      ["Tailwind CSS", "tailwindcss"],
    ],
  },
  {
    title: "Backend & Database",
    icon: Database,
    skills: [
      ["PHP", "php"],
      ["Laravel", "laravel"],
      ["Node.js", "nodejs"],
      ["Golang", "go"],
      ["MySQL", "mysql"],
      ["PostgreSQL", "postgresql"],
      ["MongoDB", "mongodb"],
    ],
  },
  {
    title: "Tools & Design",
    icon: Palette,
    skills: [
      ["Figma", "figma"],
      ["Canva", "canva"],
      ["Git", "git"],
      ["GitHub", "github"],
      ["Unity", "unity"],
    ],
  },
];

const categories = [
  "Web Development",
  "UI/UX Design",
  "VR & Game Development",
  "Other Projects",
];

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved === "light" ? "light" : "dark";
  });

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("portfolio-language");
    return saved === "en" ? "en" : "id";
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(
    null,
  );

  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const t = translations[language];

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  useEffect(() => {
    if (!sessionStorage.getItem("nanda-welcomed")) {
      setWelcomeOpen(true);
      sessionStorage.setItem("nanda-welcomed", "true");
    }
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const scrollCarousel = (category: string, direction: number) => {
    const container = carouselRefs.current[category];
    if (!container) return;

    container.scrollBy({
      left: direction * container.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  const navLinks = [
    [t.nav[0], "#about"],
    [t.nav[1], "#skills"],
    [t.nav[2], "#projects"],
    [t.nav[3], "#certificates"],
    [t.nav[4], "#contact"],
  ];

  return (
    <main>
      {welcomeOpen && (
        <div className="welcome-screen">
          <div className="welcome-content">
            <span className="welcome-mark">ND.</span>
            <p className="eyebrow">{t.welcomeEyebrow}</p>
            <h1>
              {language === "id" ? (
                <>
                  Halo, saya <span>Nanda.</span>
                </>
              ) : (
                <>
                  Hello, I'm <span>Nanda.</span>
                </>
              )}
            </h1>
            <p className="welcome-description">{t.welcomeDescription}</p>
            <button
              className="primary-button"
              onClick={() => setWelcomeOpen(false)}
            >
              {t.welcomeButton} <ArrowUpRight size={17} />
            </button>
          </div>
          <span className="welcome-decoration decoration-one" />
          <span className="welcome-decoration decoration-two" />
        </div>
      )}

      <header className="site-header">
        <a href="#home" className="brand">
          ND<span>.</span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-switch">
            <button
              className={
                language === "id" ? "language-option active" : "language-option"
              }
              onClick={() => setLanguage("id")}
              aria-label="Bahasa Indonesia"
            >
              ID
            </button>
            <span className="language-divider">/</span>
            <button
              className={
                language === "en" ? "language-option active" : "language-option"
              }
              onClick={() => setLanguage("en")}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <button
            className="icon-button theme-button"
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            className="icon-button mobile-menu-button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <section className="hero section-container" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" />
            {t.availability}
          </div>

          <p className="eyebrow">{t.heroEyebrow}</p>
          <h1>
            {t.heroTitle}
            <br />
            <span>{t.heroAccent}</span>
          </h1>

          <p className="hero-description">{t.heroDescription}</p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              {t.explore} <ArrowUpRight size={17} />
            </a>
            <a href="#contact" className="text-button">
              {t.connect} <ArrowDown size={16} />
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/nandadefrianti-cmd"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={13} />
            </a>
            <a href="mailto:nandadefrianti@gmail.com">
              Email <ArrowUpRight size={13} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-frame">
            <img
              src="/profile.jpg"
              alt="Nanda Defrianti"
              className="profile-photo"
            />
            <div className="photo-caption">
              <span>{t.based}</span>
              <strong>{t.photoCaption}</strong>
            </div>
          </div>

          <div className="floating-note note-top">
            <Sparkles size={16} />
            <span>{t.alwaysLearning}</span>
          </div>

          <div className="floating-note note-bottom">
            <span className="status-dot" />
            <span>{t.openOpportunities}</span>
          </div>

          <div className="hero-orbit" />
        </div>

        <a href="#about" className="scroll-indicator">
          {t.scroll} <ArrowDown size={14} />
        </a>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="marquee-group" key={index}>
              {t.marquee.map((item) => (
                <span key={item}>
                  {item} <i>✳</i>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section-container about-section" id="about">
        <div className="section-heading reveal">
          <p className="eyebrow">{t.aboutLabel}</p>
          <h2>
            {t.aboutTitle}
            <br />
            <span>{t.aboutAccent}</span>
          </h2>
        </div>

        <div className="about-content reveal">
          <p className="about-lead">{t.aboutLead}</p>

          <div className="about-details">
            <p>{t.aboutParagraph1}</p>
            <p>{t.aboutParagraph2}</p>
          </div>

          <div className="about-facts">
            <div>
              <strong>03</strong>
              <span>{t.facts[0]}</span>
            </div>
            <div>
              <strong>CS</strong>
              <span>{t.facts[1]}</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>{t.facts[2]}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="section-container">
          <div className="section-heading reveal">
            <p className="eyebrow">{t.skillsLabel}</p>
            <h2>
              {t.skillsTitle} <span>{t.skillsAccent}</span>
            </h2>
            <p className="section-description">{t.skillsDescription}</p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;

              return (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-card-heading">
                    <span className="skill-icon">
                      <Icon size={21} />
                    </span>
                    <span className="skill-number">0{index + 1}</span>
                  </div>

                  <h3>{group.title}</h3>

                  <div className="skill-list">
                    {group.skills.map(([name, slug]) => (
                      <div className="skill-item" key={name}>
                        <img
                          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`}
                          alt=""
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                          }}
                        />
                        <span>{name}</span>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-container projects-section" id="projects">
        <div className="section-heading reveal">
          <p className="eyebrow">{t.projectsLabel}</p>
          <h2>
            {t.projectsTitle} <span>{t.projectsAccent}</span>
          </h2>
          <p className="section-description">{t.projectsDescription}</p>
        </div>

        <div className="project-categories">
          {categories.map((category, categoryIndex) => {
            const categoryProjects = projects.filter(
              (project) => project.category === category,
            );

            return (
              <div className="project-category reveal" key={category}>
                <div className="category-heading">
                  <div>
                    <span className="category-index">0{categoryIndex + 1}</span>
                    <h3>
                      {
                        t.categoryNames[
                          category as keyof typeof t.categoryNames
                        ]
                      }
                    </h3>
                    <span className="project-count">
                      {String(categoryProjects.length).padStart(2, "0")}{" "}
                      {t.projectCount}
                    </span>
                  </div>

                  <div className="carousel-controls">
                    <button
                      className="icon-button"
                      aria-label="Previous projects"
                      onClick={() => scrollCarousel(category, -1)}
                    >
                      <ArrowLeft size={18} />
                    </button>
                    <button
                      className="icon-button"
                      aria-label="Next projects"
                      onClick={() => scrollCarousel(category, 1)}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>

                <div
                  className="project-carousel"
                  ref={(element) => {
                    carouselRefs.current[category] = element;
                  }}
                >
                  {categoryProjects.map((project, index) => (
                    <article className="project-card" key={project.title}>
                      {/* PROJECT IMAGE */}
                      {project.image && (
                        <div className="project-card-image">
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            loading="lazy"
                          />

                          <span className="project-image-badge">↗</span>
                        </div>
                      )}

                      <div className="project-card-top">
                        <span className="project-card-number">
                          {t.projectNumber} /{" "}
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="project-card-icon">
                          {category === "UI/UX Design" ? (
                            <Palette size={21} />
                          ) : category === "Web Development" ? (
                            <Globe size={21} />
                          ) : (
                            <Code2 size={21} />
                          )}
                        </span>
                      </div>

                      <div className="project-card-content">
                        <p className="eyebrow">
                          {
                            t.categoryNames[
                              category as keyof typeof t.categoryNames
                            ]
                          }
                        </p>
                        <h4>{project.title}</h4>
                        <p className="project-description">
                          {
                            t.projectDescriptions[
                              project.title as keyof typeof t.projectDescriptions
                            ]
                          }
                        </p>

                        <div className="project-tags">
                          {project.stack.map((item) => (
                            <span key={item}>{item}</span>
                          ))}
                        </div>
                      </div>

                      <div className="project-card-footer">
                        <span>{t.projectFooter}</span>
                        <div>
                          {project.link && (
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`View ${project.title}`}
                            >
                              <ArrowUpRight size={17} />
                            </a>
                          )}
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} GitHub`}
                            >
                              <Globe size={17} />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="certificates-section" id="certificates">
        <div className="section-container">
          <div className="section-heading reveal">
            <p className="eyebrow">{t.certificatesLabel}</p>
            <h2>
              {t.certificatesTitle} <span>{t.certificatesAccent}</span>
            </h2>
            <p className="section-description">{t.certificatesDescription}</p>
          </div>

          <div className="certificate-grid">
            {[
              {
                title: "Intelligent by Design: Build an AI Agent",
                provider: "IBM SkillsBuild",
                date: "25 November 2026",
                duration: "3 hours 30 minutes",
                image: "/certificates/ibm-ai-agent.png",
                type: "AI & AGENT DEVELOPMENT",
              },
              {
                title: "Build an AI Agent — Credly Badge",
                provider: "IBM SkillsBuild · Credly",
                date: "2026",
                duration: "Digital Badge",
                image: "/certificates/ibm-ai-agent-badge.png",
                type: "DIGITAL BADGE",
              },
              {
                title: "Introduction to Large Language Models",
                provider: "IBM SkillsBuild",
                date: "24 November 2026",
                duration: "1 hour 30 minutes",
                image: "/certificates/ibm-llm.png",
                type: "ARTIFICIAL INTELLIGENCE",
              },
              {
                title: "Lab: Troubleshoot Your Code Using IBM Bob",
                provider: "IBM SkillsBuild",
                date: "23 November 2026",
                duration: "30 minutes",
                image: "/certificates/ibm-bob.png",
                type: "CODING & DEVELOPMENT",
              },
            ].map((certificate) => (
              <article
                className="certificate-card reveal"
                key={certificate.image}
              >
                <button
                  type="button"
                  className="certificate-image-button"
                  onClick={() => setSelectedCertificate(certificate.image)}
                  aria-label={`View ${certificate.title}`}
                >
                  <img
                    src={certificate.image}
                    alt={certificate.title}
                    className="certificate-image"
                    loading="lazy"
                  />
                  <span className="certificate-zoom">
                    <ArrowUpRight size={18} />
                    {language === "id"
                      ? "Lihat sertifikat"
                      : "View certificate"}
                  </span>
                </button>

                <div className="certificate-card-content">
                  <span className="certificate-type">{certificate.type}</span>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.provider}</p>
                  <div className="certificate-meta">
                    <span>{certificate.date}</span>
                    <span>{certificate.duration}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {selectedCertificate && (
          <div
            className="certificate-modal"
            onClick={() => setSelectedCertificate(null)}
            role="presentation"
          >
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close preview"
            >
              <X size={24} />
            </button>

            <img
              src={selectedCertificate}
              alt="Certificate preview"
              className="certificate-modal-image"
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}
      </section>

      <section className="section-container education-section">
        <div className="section-heading reveal">
          <p className="eyebrow">{t.educationLabel}</p>
          <h2>
            {t.educationTitle} <span>{t.educationAccent}</span>
          </h2>
        </div>

        <div className="education-card reveal">
          <div className="education-date">2025 — PRESENT</div>
          <div className="education-info">
            <h3>Cakrawala University</h3>
            <p>Computer Science</p>
            <span>{t.educationStatus}</span>
          </div>
          <span className="education-mark">EDU.</span>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-container contact-content reveal">
          <p className="eyebrow">{t.contactLabel}</p>
          <h2>
            {t.contactTitle}
            <br />
            <span>{t.contactAccent}</span>
          </h2>
          <p>{t.contactDescription}</p>

          <a href="mailto:nandadefrianti@gmail.com" className="primary-button">
            {t.contactButton} <Mail size={17} />
          </a>

          <div className="contact-links">
            <a
              href="https://github.com/nandadefrianti-cmd"
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href="mailto:nandadefrianti@gmail.com">
              Email <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="brand">
          ND<span>.</span>
        </a>
        <p>{t.footer}</p>
        <a href="#home" className="back-to-top">
          {t.backToTop} ↑
        </a>
      </footer>
    </main>
  );
}

export default App;
