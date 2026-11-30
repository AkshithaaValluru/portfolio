import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Play,
  Send,
  Sparkles,
  Trophy,
  Users,
  X,
} from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = {
  github: "https://github.com/AkshithaaValluru",
  linkedin: "https://www.linkedin.com/in/akshitha-valluru-977a64381",
};

const skills = [
  { title: "Programming", icon: Code2, items: ["Python","C"] },
  { title: "Web Development", icon: BriefcaseBusiness, items: ["HTML", "CSS", "JavaScript","React"] },
  { title: "Tools & Platforms", icon: Sparkles, items: ["GitHub", "VS Code", "Google Colab"] },
  { title: "Artificial Intelligence", icon: BriefcaseBusiness, items: ["Machine Learning", "Deep Learning","Convolutional Neural Networks"] },
  { title: "Database", icon: Code2, items: ["PostgreSQL"] },
  { title: "Data Science", icon: Sparkles, items: ["Pandas", "NumPy", "Matplotlib","Scikit-learn",] },

];

const projects = [
  {
    number: "01",
    title: "Smart Event Registration & Attendance Management System",
    description:
      "A web-based event management platform supporting student registration, attendance tracking, QR-code check-in, event scheduling, and structured approval workflows.",
    technologies: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Local Storage", "QRious"],
    features: [
      "Student Registration",
      "Faculty Event Management",
      "Admin Approval Workflow",
      "QR Code Generation",
      "Attendance Tracking",
      "Event Search & Filtering",
      "Registration Conflict Detection",
    ],
    demo: `${import.meta.env.BASE_URL}videos/smart-event-demo.mp4`,
    repo: socialLinks.github,
    featured: true,
  },
  {
    number: "02",
    title: "TalentSync AI",
    description:
      "An AI-powered resume matching and candidate evaluation platform designed to streamline recruitment and support more informed candidate selection.",
    technologies: ["Artificial Intelligence", "Resume Matching", "Candidate Evaluation"],
    demo: `${import.meta.env.BASE_URL}videos/talentsync-ai-demo.mp4`,
    repo: socialLinks.github,
  },

];

const achievements = [
  {
    title: "Second Prize – Hackathon",
    event: "Software Freedom Festival (SFF 3.0)",
    organization: "Organized by OSS",
    description:
      "Secured second prize as an individual participant in a college-level hackathon.",
    icon: "🥈",
    year: "2025",
    image: "/images/second-prize-hackathon.png",
    imageAlt: "Second prize recognition at the Software Freedom Festival hackathon",
    compactImage: true,
  },
   {
    title: "Academic Recognition",
    event: "Kalasalingam Academy of Research and Education",
    organization: "College Achievement",
    description:
      "Recognized for achievement during my academic journey at college.",
    icon: "🎓",
    year: "2026",
    image: "/images/academic-recognition.png",
  },
   {
    title: "Best AI Solution Award",
    event: "Innoventia 2K26",
    organization: "AVIT – National Level Project Expo",
    description:
      "Received the Best AI Solution Award as a team at a national-level project expo.",
    icon: "🏆",
    year: "2026",
  }
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  return (
    <motion.div
      className={`section-heading ${align === "center" ? "center" : ""}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Akshitha portfolio home">
        <span>AV</span>
        Akshitha
      </a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#contact">
        Let&apos;s Connect <ArrowRight size={16} />
      </a>
      <button
        className="menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
      >
        {open ? <X /> : <Menu />}
      </button>
      {open && (
        <motion.nav
          className="mobile-nav"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Mobile navigation"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label} <ChevronRight size={16} />
            </a>
          ))}
        </motion.nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -36 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="availability">
            <span /> Building What's Next
          </div>
          <p className="hero-kicker">Hello, I&apos;m</p>
          <h1><span>Valluru Venkata Akshitha</span></h1>
          <h2>AI/ML Enthusiast <i /> Aspiring ML Engineer <i /> CSE Student</h2>
          <p className="hero-intro">
            
              Passionate about Artificial Intelligence, Machine Learning, Full-Stack Development,
              and Space Technology. Fascinated by emerging innovations and the mysteries of space,
              I strive to build intelligent solutions, explore new ideas, and solve real-world
              problems through technology.
        
          </p>
          <div className="hero-actions">
            <a className="button primary" href={`${import.meta.env.BASE_URL}Valluru_Venkata_Akshitha_Resume.pdf`} download>
              <Download size={18} /> Download Resume
            </a>
            <a className="button secondary" href="#projects">
              View Projects <ArrowDown size={18} />
            </a>
          </div>
          <div className="hero-socials">
            <span>Connect with me</span>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="portrait-wrap"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="portrait-ring">
            <img src={`${import.meta.env.BASE_URL}akshitha.jpeg`} alt="Professional portrait of Akshitha" />
          </div>
          <motion.div
            className="floating-card code-card"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <Code2 size={21} />
            <div><strong>Building with purpose</strong><span>AI + Web Technology</span></div>
          </motion.div>
          <motion.div
            className="floating-card cgpa-card"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Trophy size={20} />
            <div><strong>9.32</strong><span>Academic CGPA</span></div>
          </motion.div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
        <span>Scroll to explore</span><ArrowDown size={16} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionHeading eyebrow="About Me" title={<>Curious mind. <span>Practical builder.</span></>} />
        <div className="about-grid">
          <motion.div
            className="about-copy"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <p>
              I am a Computer Science Engineering student with a strong interest in Artificial
              Intelligence, Machine Learning, Automation, Full-Stack Development,Space technology and emerging
              technologies.
            </p>
            <p>
              I enjoy learning new concepts, building practical projects, and exploring innovative
              solutions that create real-world impact. Every project is an opportunity to combine
              thoughtful problem-solving with technology that is useful, accessible, and scalable.
            </p>
            <div className="focus-row">
              <span><Check size={16} /> AI & Machine Learning</span>
              <span><Check size={16} /> Full-Stack Development</span>

            </div>
          </motion.div>
          <motion.div
            className="education-card glass-panel"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="icon-box"><GraduationCap /></div>
            <div>
              <span className="card-label">Current Education</span>
              <h3>B.Tech Computer Science and Engineering</h3>
              <p className="specialization">Specialization in Artificial Intelligence & Machine Learning</p>
              <div className="institution">
                <BookOpen size={18} />
                <span>Kalasalingam Academy of Research and Education</span>
              </div>
              <div className="card-stats">
                <div><span>CGPA</span><strong>9.32/10</strong></div>
                <div><span>Duration</span><strong>2024 – 2028</strong></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Toolkit"
          title={<>Skills I <span>bring to the table.</span></>}
          description="A growing toolkit grounded in programming fundamentals, web technologies, and modern development platforms."
          align="center"
        />
        <motion.div
          className="skills-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
        >
          {skills.map(({ title, icon: Icon, items }) => (
            <motion.article className="skill-card glass-panel" variants={fadeUp} key={title}>
              <div className="skill-icon"><Icon /></div>
              <h3>{title}</h3>
              <div className="skill-tags">
                {items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          title={<>Projects built to <span>solve real problems.</span></>}
          description="A selection of projects where I apply technology, structured thinking, and a user-first approach."
        />
        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card glass-panel ${project.featured ? "featured" : ""}`}
              key={project.title}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.15 }}
            >
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  {project.featured && <span className="status live">Featured Project</span>}
                  {project.upcoming && <span className="status upcoming">Coming Soon</span>}
                </div>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.technologies.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                {project.features && (
                  <div className="feature-list">
                    {project.features.map((feature) => (
                      <span key={feature}><Check size={15} /> {feature}</span>
                    ))}
                  </div>
                )}
                {!project.upcoming && (
                  <div className="project-actions">
                    <a href={project.repo} target="_blank" rel="noreferrer">
                      <Github size={17} /> GitHub Repository <ExternalLink size={14} />
                    </a>
                    {project.demo ? (
                      <a href={project.demo} target="_blank" rel="noreferrer">
                        <Play size={17} /> Watch Demo <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span className="disabled-link"><Play size={17} /> Demo Coming Soon</span>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section className="section achievements" id="achievements">
      <div className="container">
        <SectionHeading
          eyebrow="Milestones"
          title={<>Progress worth <span>celebrating.</span></>}
          description="Academic discipline, active participation, and a consistent commitment to learning."
          align="center"
        />
        <motion.div
          className="achievement-grid"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {achievements.map(({ icon, title, event, year, image, imageAlt, compactImage }, index) => (
            <motion.div
              className={`achievement-card glass-panel ${image ? "has-photo" : ""} ${compactImage ? "compact-photo" : ""}`}
              variants={fadeUp}
              transition={{ delay: index * 0.08 }}
              key={title}
            >
              <div className="achievement-content">
                <span className="achievement-icon" aria-hidden="true">{icon}</span>
                <strong>{title}</strong>
                <span>{event} • {year}</span>
              </div>
              {image && (
                <img
                  className="achievement-photo"
                  src={image}
                  alt={imageAlt || `${title} award photo`}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education" id="education">
      <div className="container education-layout">
        <SectionHeading
          eyebrow="Education"
          title={<>Building a strong <span>technical foundation.</span></>}
          description="Focused on core computer science concepts with a specialization in intelligent systems."
        />
        <motion.div
          className="timeline glass-panel"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <div className="timeline-marker"><GraduationCap /></div>
          <div className="timeline-content">
            <span>2024 – 2028</span>
            <h3>B.Tech Computer Science and Engineering (AI & ML)</h3>
            <p>Kalasalingam Academy of Research and Education</p>
            <div><Trophy size={17} /> Academic CGPA: <strong>9.32/10</strong></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`);
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <motion.div
          className="contact-copy"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <span className="eyebrow light">Get In Touch</span>
          <h2>Let&apos;s build something <span>meaningful.</span></h2>
          <p>
            I&apos;m actively looking for AI/ML, software engineering, and full-stack internship
            opportunities. Have a project, opportunity, or idea? I&apos;d love to hear about it.
          </p>
          <div className="contact-links">
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              <Github /><span><small>Explore my code</small>GitHub</span><ArrowRight />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /><span><small>Connect professionally</small>LinkedIn</span><ArrowRight />
            </a>
            <a href={`${import.meta.env.BASE_URL}Valluru_Venkata_Akshitha_Resume.pdf`} download>
              <Download /><span><small>View my experience</small>Download Resume</span><ArrowRight />
            </a>
          </div>
        </motion.div>
        <motion.form
          className="contact-form glass-panel"
          onSubmit={handleSubmit}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="form-heading">
            <Mail />
            <div><h3>Send a message</h3><p>I&apos;ll get back to you as soon as possible.</p></div>
          </div>
          <label>
            Your Name
            <input name="name" type="text" placeholder="Enter your name" required />
          </label>
          <label>
            Email Address
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" placeholder="Tell me about your opportunity or idea..." required />
          </label>
          <button className="button primary" type="submit">
            {submitted ? <><Check size={18} /> Message Prepared</> : <><Send size={18} /> Send Message</>}
          </button>
        </motion.form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home"><span>AV</span> Akshitha</a>
        <p>Designed and Developed by <strong>Valluru Venkata Akshitha</strong></p>
        <div>
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <>
      <div className="bg-glow-container" aria-hidden="true">
        <div className="glow-blob blob-1" />
        <div className="glow-blob blob-2" />
        <div className="glow-blob blob-3" />
        <div className="grid-overlay" />
      </div>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}