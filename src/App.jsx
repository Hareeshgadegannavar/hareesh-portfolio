
import { motion, useReducedMotion } from "framer-motion";
import { BriefcaseBusiness, GraduationCap, Phone } from "lucide-react";
import {
  siAndroidstudio,
  siCss,
  siDjango,
  siDocker,
  siGit,
  siGithub,
  siGithubactions,
  siHtml5,
  siJavascript,
  siMysql,
  siOpenjdk,
  siPython,
  siSpringboot,
  siSqlite,
} from "simple-icons";

import ParticleField from "./components/ParticleField";
import "./App.css";

const skillLogos = {
  Java: siOpenjdk,
  JavaScript: siJavascript,
  Python: siPython,
  "Spring Boot": siSpringboot,
  HTML: siHtml5,
  CSS: siCss,
  "Spring Boot (Foundational)": siSpringboot,
  Django: siDjango,
  MySQL: siMysql,
  SQLite: siSqlite,
  Git: siGit,
  GitHub: siGithub,
  "Android Studio": siAndroidstudio,
  Docker: siDocker,
  "CI/CD": siGithubactions,
};

const skillLogoColors = {
  Java: "#f4eff5",
  Django: "#72c99b",
  GitHub: "#f4eff5",
  SQLite: "#78b7e8",
};

const skillInitials = {
  SQL: "SQL",
  "VS Code": "VS",
  "Data Structures & Algorithms": "DSA",
  OOP: "OOP",
  "REST APIs": "API",
  "Machine Learning": "ML",
  "Cloud Services": "CLOUD",
  "Spring Data JPA": "JPA",
  Hibernate: "HIB",
  IoT: "IoT",
  Database: "DB",
};

const skillGroups = [
  { title: "Programming", items: ["Java", "JavaScript", "Python", "SQL"] },
  { title: "Frontend", items: ["HTML", "CSS"] },
  { title: "Frameworks", items: ["Spring Boot (Foundational)", "Django"] },
  { title: "Databases", items: ["MySQL", "SQLite"] },
  { title: "Tools", items: ["Git", "GitHub", "VS Code", "Android Studio"] },
  { title: "Core Concepts", items: ["Data Structures & Algorithms", "OOP", "REST APIs"] },
  { title: "Additional Exposure", items: ["Docker", "CI/CD", "Machine Learning", "Cloud Services"] },
];

const experiences = [
  {
    role: "Java Full Stack Development Trainee",
    company: "Tap Academy",
    period: "Jun 2025 – Jan 2026",
    details: [
      "Practiced building web applications with Java, HTML, CSS, JavaScript, Spring Boot, and MySQL.",
      "Gained exposure to debugging, testing, and application deployment workflows.",
    ],
  },
  {
    role: "AI & DevOps Engineer Trainee",
    company: "Rooman Technologies Pvt. Ltd.",
    period: "Nov 2024 – Mar 2025",
    details: [
      "Explored AI/ML solutions using Python, machine-learning frameworks, and cloud services.",
      "Learned CI/CD pipeline fundamentals and Docker-based application deployment.",
    ],
  },
  {
    role: "Full-Stack Development Intern",
    company: "Svarks Technologies LLP",
    period: "Oct 2023 – Nov 2023",
    details: [
      "Developed responsive front-end pages using HTML, CSS, and JavaScript.",
      "Worked with an Agile team on development and code-quality practices.",
    ],
  },
];

const projects = [
  {
    title: "Student Management System",
    details: [
      "Built a Spring Boot backend with MySQL using Spring Data JPA and Hibernate.",
      "Created a Student entity and verified Hibernate table generation for student ID, name, email, and course fields.",
      "REST API functionality and CRUD operations are not yet verified.",
    ],
    technologies: ["Spring Boot", "MySQL", "Spring Data JPA", "Hibernate"],
  },
  {
    title: "Smart Agriculture Using IoT & AI/ML",
    details: [
      "Monitored soil moisture, temperature, and humidity in real time.",
      "Applied machine-learning techniques to sensor data for irrigation and crop-yield prediction.",
    ],
    technologies: ["IoT", "Python", "Machine Learning"],
  },
  {
    title: "College Management System",
    details: [
      "Built a Django application to manage student records, examinations, and results.",
      "Used MySQL and Django ORM for database operations.",
    ],
    technologies: ["Django", "MySQL"],
  },
  {
    title: "Grand Coffee Shop Management System",
    details: [
      "Developed a Django application for menu, order, billing, and inventory management.",
      "Integrated database operations and REST API functionality.",
    ],
    technologies: ["Django", "Database", "REST APIs"],
  },
];

const education = [
  {
    qualification: "B.E. – Information Science and Engineering",
    institution: "SKSVMAC College of Engineering and Technology",
    period: "2021 – 2025",
  },
  {
    qualification: "PUC",
    institution: "JSS SSM College, Vidyagiri, Dharwad",
    period: "2019 – 2021",
  },
  {
    qualification: "SSLC",
    institution: "Government High School, Yerebudihal, Dharwad",
    period: "2018 – 2019",
  },
];

function SocialIcon({ type }) {
  if (type === "github") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.3-2.61 5.24-5.1 5.52.4.35.75 1.03.75 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.02 18.5H5V9h3.02v9.5ZM6.51 7.7a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 18.5h-3.02v-4.62c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.7H9.64V9h2.9v1.3h.04c.4-.75 1.39-1.54 2.86-1.54 3.06 0 3.62 2.02 3.62 4.65v5.09Z"/>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="m3 7 9 7 9-7"/>
    </svg>
  );
}

function SkillLogo({ name }) {
  const icon = skillLogos[name];
  const initials = skillInitials[name] ?? name.slice(0, 3).toUpperCase();

  return (
    <span className="skill-logo-mark" aria-hidden="true">
      {icon ? (
        <svg viewBox="0 0 24 24" focusable="false">
          <path d={icon.path} fill={skillLogoColors[name] ?? `#${icon.hex}`} />
        </svg>
      ) : (
        <span className="skill-logo-initials">{initials}</span>
      )}
    </span>
  );
}

function CinematicSection({ id, className, children }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={className}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 1.05,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="section-orbits" aria-hidden="true">
        <span className="section-orbit section-orbit-one" />
        <span className="section-orbit section-orbit-two" />
      </div>
      {children}
    </motion.section>
  );
}

function App() {
  return (
    <main className="portfolio" id="home">
      <ParticleField />

      <nav className="navbar">
        <a href="#home" className="logo">
          HAREESH<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="mailto:harishug123@gmail.com"
          className="nav-contact"
        >
          Let's Talk <span>↗</span>
        </a>
      </nav>

      <section className="hero">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </div>

          <p className="intro-label">HELLO, I'M</p>

          <h1>
            HAREESH
            <br />
            <span>GADEGANNAVAR</span>
          </h1>

          <h2>
            Java Full Stack <span>Developer</span>
          </h2>

          <p className="hero-description">
            I build practical web applications using
            modern technologies, clean code and
            creative problem-solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work
              	<span>↗</span>
            </a>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              className="secondary-btn"
              target="_blank"
              rel="noreferrer"
            >
              Resume
              <span>↓</span>
            </a>
          </div>

          <div className="social-links">
  <a href="https://github.com/Hareeshgadegannavar"
     target="_blank" rel="noreferrer" aria-label="GitHub">
    <SocialIcon type="github" />
  </a>

  <a href="https://www.linkedin.com/in/hareesh-gadegannavar-46ba72311/"
     target="_blank" rel="noreferrer" aria-label="LinkedIn">
    <SocialIcon type="linkedin" />
  </a>

  <a href="mailto:harishug123@gmail.com" aria-label="Email">
    <SocialIcon type="email" />
  </a>
</div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.2 }}
        >
          <div className="portrait-glow" />

          <div className="portrait-card">
            <div className="portrait-frame">
              <img
                src={`${import.meta.env.BASE_URL}images/profile.png`}
                alt="Hareesh Gadegannavar"
              />
            </div>
          </div>

          <div className="floating-card">
            <span>&lt;/&gt;</span>
            <div>
              <strong>Full Stack Developer</strong>
              <span>Java • Spring Boot • MySQL</span>
            </div>
          </div>

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
        </motion.div>
      </section>
      <div className="hero-footer">
        <span>JAVA • SPRING BOOT • MYSQL • WEB DEVELOPMENT</span>
        <a href="#about">SCROLL TO EXPLORE ↓</a>
      </div>

<CinematicSection className="about-section" id="about">
  <div className="section-heading">
    <span className="section-tag">GET TO KNOW ME</span>
    <h2>About <span>Me</span></h2>
    <p>A little introduction about my journey and passion for technology.</p>
  </div>

  <div className="about-grid">
    <div className="about-text">
      <h3>Building my journey in <span>Software Development</span></h3>

      <p>
        I'm Hareesh Gadegannavar, an Information Science and
        Engineering graduate passionate about building practical
        software applications and solving real-world problems.
      </p>

      <p>
        I have training experience in Java Full Stack Development
        and foundational knowledge of Java, Spring Boot, SQL,
        MySQL, HTML and CSS. I enjoy learning new technologies
        and turning ideas into useful applications.
      </p>

      <p>
        Through my academic projects and internship experiences,
        I've explored web application development, database
        operations and IoT-based solutions.
      </p>

      <a href={`${import.meta.env.BASE_URL}resume.pdf`} target="_blank" rel="noreferrer"
         className="primary-btn">
        View My Resume <span>↗</span>
      </a>
    </div>

    <div className="about-cards">
      <div className="about-card">
        <span className="about-card-number">01</span>
        <h4>Education</h4>
        <p>B.E. Information Science and Engineering</p>
        <small>2021 – 2025</small>
      </div>

      <div className="about-card">
        <span className="about-card-number">02</span>
        <h4>Development Focus</h4>
        <p>Java Full Stack Development</p>
        <small>Java · Spring Boot · MySQL</small>
      </div>

      <div className="about-card">
        <span className="about-card-number">03</span>
        <h4>Career Goal</h4>
        <p>Entry-level Java Developer / Software Engineer</p>
        <small>Open to opportunities</small>
      </div>
    </div>
  </div>
</CinematicSection>

<CinematicSection className="skills-section" id="skills">
  <div className="section-heading">
    <span className="section-tag">MY TECHNICAL EXPERTISE</span>
    <h2>My <span>Skills</span></h2>
    <p>Technologies and tools I have learned and worked with.</p>
  </div>

  <div className="skills-grid">
    {skillGroups.map((group, index) => (
      <div className="skill-card" key={group.title}>
        <span className="skill-number">{String(index + 1).padStart(2, "0")}</span>
        <h3>{group.title}</h3>
        <div className="skill-logos">
          {group.items.map((skill) => (
            <div className="skill-logo" key={skill} title={skill}>
              <SkillLogo name={skill} />
              <span className="skill-logo-label">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
</CinematicSection>

<CinematicSection className="resume-section" id="experience">
  <div className="section-heading">
    <span className="section-tag">WHERE I HAVE LEARNED</span>
    <h2>Experience</h2>
    <p>Training and internship experience from my resume.</p>
  </div>

  <div className="resume-grid">
    {experiences.map((experience) => (
      <article className="resume-card" key={experience.role}>
        <span className="resume-card-icon" aria-hidden="true">
          <BriefcaseBusiness size={19} />
        </span>
        <h3>{experience.role}</h3>
        <p className="resume-meta">{experience.company} · {experience.period}</p>
        <ul>
          {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
      </article>
    ))}
  </div>
</CinematicSection>

<CinematicSection className="resume-section" id="projects">
  <div className="section-heading">
    <span className="section-tag">SELECTED WORK</span>
    <h2>My <span>Projects</span></h2>
    <p>Academic and personal projects described in my resume.</p>
  </div>

  <div className="resume-grid projects-grid">
    {projects.map((project) => (
      <article className="resume-card" key={project.title}>
        <h3>{project.title}</h3>
        <ul>
          {project.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <div className="skill-tags">
          {project.technologies.map((technology) => (
            <span className="project-tech" key={technology}>
              <SkillLogo name={technology} />
              <span>{technology}</span>
            </span>
          ))}
        </div>
      </article>
    ))}
  </div>
</CinematicSection>

<CinematicSection className="resume-section" id="education">
  <div className="section-heading">
    <span className="section-tag">ACADEMIC BACKGROUND</span>
    <h2>Education</h2>
    <p>My education history, as listed on my resume.</p>
  </div>

  <div className="resume-grid education-grid">
    {education.map((item) => (
      <article className="resume-card education-card" key={item.qualification}>
        <span className="resume-card-icon" aria-hidden="true">
          <GraduationCap size={20} />
        </span>
        <span className="skill-number">{item.period}</span>
        <h3>{item.qualification}</h3>
        <p>{item.institution}</p>
      </article>
    ))}
  </div>
</CinematicSection>

<CinematicSection className="resume-section contact-section" id="contact">
  <div className="section-heading">
    <span className="section-tag">LET'S CONNECT</span>
    <h2>Get in <span>Touch</span></h2>
    <p>Open to entry-level Java Developer and Software Engineer opportunities.</p>
  </div>

  <div className="contact-links">
    <a href="mailto:harishug123@gmail.com">
      <span aria-hidden="true"><SocialIcon type="email" /></span>
      <span>harishug123@gmail.com</span>
    </a>
    <a href="tel:+919633345220">
      <Phone size={20} aria-hidden="true" />
      <span>+91 96333 45220</span>
    </a>
    <a href="https://www.linkedin.com/in/hareesh-gadegannavar-46ba72311/" target="_blank" rel="noreferrer">
      <span aria-hidden="true"><SocialIcon type="linkedin" /></span>
      <span>LinkedIn</span>
    </a>
    <a href="https://github.com/Hareeshgadegannavar" target="_blank" rel="noreferrer">
      <span aria-hidden="true"><SocialIcon type="github" /></span>
      <span>GitHub</span>
    </a>
  </div>
</CinematicSection>

    </main>
  );
}

export default App;
