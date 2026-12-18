import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import resumeUrl from "../assets/resume/Madhan_G_Python_Developer_Resume.pdf";
import myImage from "../assets/images/MyPic.jpeg";

const skills = [
  ["language", "devicon-python-plain colored", "Python", 90, "85%"],
  ["framework", "devicon-django-plain", "Django", 85, "75%"],
  ["language", "devicon-html5-plain colored", "HTML", 92, "92%"],
  ["language", "devicon-css3-plain colored", "CSS", 85, "85%"],
  ["language", "devicon-javascript-plain colored", "JavaScript", 75, "65%"],
  ["database", "fas fa-database", "SQL", 80, "80%"],
  ["database", "devicon-mysql-plain colored", "MySQL", 78, "78%"],
  ["tool", "devicon-git-plain colored", "Git & GitHub", 82, "82%"],
  ["other", "fas fa-puzzle-piece", "Problem Solving", 88, "78%"],
];

export default function Home() {
  const canvasRef = useRef(null);
  const typingRef = useRef(null);
  const [filter, setFilter] = useState("all");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState({
    type: "",
    text: "",
    visible: false,
  });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const roles = [
      "Python Developer",
      "Django Developer",
      "Full Stack Learner",
      "Backend Developer",
      "Frontend Developer",
      "Problem Solver",
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout;
    const type = () => {
      if (!typingRef.current) return;
      const role = roles[roleIndex];
      typingRef.current.textContent = deleting
        ? role.substring(0, charIndex - 1)
        : role.substring(0, charIndex + 1);
      if (deleting) charIndex -= 1;
      else charIndex += 1;
      let speed = deleting ? 50 : 100;
      if (!deleting && charIndex === role.length) {
        speed = 2000;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 500;
      }
      timeout = window.setTimeout(type, speed);
    };
    timeout = window.setTimeout(type, 100);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    let mouse = { x: null, y: null };
    let frame;
    const resize = () => {
      canvas.width = canvas.parentElement.offsetWidth;
      canvas.height = canvas.parentElement.offsetHeight;
      particles = [];
      const count = Math.min(
        100,
        Math.floor((canvas.width * canvas.height) / 10000),
      );
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 1.5 + 0.5,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.1,
        });
      }
    };
    const move = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const leave = () => {
      mouse = { x: null, y: null };
    };
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            p.x -= dx * 0.01;
            p.y -= dy * 0.01;
          }
        }
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${(1 - distance / 150) * 0.15})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      frame = requestAnimationFrame(animate);
    };
    resize();
    animate();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", move);
    canvas.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", move);
      canvas.removeEventListener("mouseleave", leave);
    };
  }, []);

  useEffect(() => {
    let animated = false;
    const run = () => {
      const about = document.getElementById("about");
      if (
        !animated &&
        about &&
        about.getBoundingClientRect().top < window.innerHeight - 100
      ) {
        animated = true;
        document.querySelectorAll(".stat-number").forEach((counter) => {
          const target = parseInt(counter.dataset.target, 10);
          const suffix = counter.dataset.suffix || "";
          let current = 0;
          const increment = target / 50;
          const timer = window.setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              window.clearInterval(timer);
            }
            counter.textContent = `${Math.floor(current)}${suffix}`;
          }, 30);
        });
      }
      const skillsSection = document.getElementById("skills");
      if (
        skillsSection &&
        skillsSection.getBoundingClientRect().top < window.innerHeight - 100
      ) {
        document.querySelectorAll(".skill-bar-fill").forEach((bar) => {
          bar.style.width = `${bar.dataset.width}%`;
        });
      }
    };
    window.addEventListener("scroll", run);
    run();
    return () => window.removeEventListener("scroll", run);
  }, []);

  const submitForm = async (e) => {
    e.preventDefault();

    setSending(true);

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      );

      alert("Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Email sending failed:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const setField = (event) =>
    setForm((value) => ({ ...value, [event.target.name]: event.target.value }));

  return (
    <main>
      <section className="hero section" id="hero">
        <canvas id="particles-canvas" ref={canvasRef}></canvas>
        <div className="hero-content">
          <p className="hero-greeting">Hello, I'm</p>
          <h1 className="hero-name">
            Madhan <span>G</span>
          </h1>
          <div className="hero-role">
            <span>I'm a </span>
            <span className="typing-text" ref={typingRef}></span>
          </div>
          <p className="hero-tagline">
            Building scalable web applications with Python and modern web
            technologies. Passionate about clean code, elegant design, and
            continuous learning.
          </p>
          <div className="hero-buttons">
            <a href={resumeUrl} className="btn-primary" download>
              <i className="fas fa-download"></i> Download Resume
            </a>
            <a href="#contact" className="btn-outline">
              <i className="fas fa-paper-plane"></i> Hire Me
            </a>
          </div>
          <div className="hero-social">
            <a
              href="https://www.linkedin.com/in/madhan1608"
              target="_blank"
              rel="noopener"
              className="social-icon"
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="https://github.com/MadhanG16"
              target="_blank"
              rel="noopener"
              className="social-icon"
              aria-label="GitHub"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.instagram.com/__.mxxthxn.__?igsh=ZmF2ZDdhNnM0aGc2"
              target="_blank"
              rel="noopener"
              className="social-icon"
              aria-label="Instagram"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="mailto:madhang.1608@gmail.com"
              className="social-icon"
              aria-label="Email"
            >
              <i className="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// About Me</span>
            <h2 className="section-title">
              Know <span>Who I Am</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="about-grid">
            <div className="about-image-wrapper reveal-left">
              <div className="about-image-card">
                <div className="about-image-placeholder">
                  {/* <i
                    className="fas fa-code"
                    style={{ color: "rgba(0, 0, 0, 0.4)" }}
                  ></i> */}
                  <img
                    src={myImage}
                    alt="Madhan G, Python and software developer"
                    className="about-profile-image"
                    width="800"
                    height="800"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {/* <div className="about-image-decoration"></div> */}
              </div>
            </div>
            <div className="about-content reveal-right">
              <h3>
                A passionate{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Developer
                </span>{" "}
                from Tamil Nadu
              </h3>
              <p>
                Motivated and passionate Computer Science student with strong
                interest in Python, Django, Backend Development, and Full Stack
                technologies. I enjoy building real-world scalable applications
                and continuously improving my development skills.
              </p>
              <p>
                Completed B.Tech in Computer Science and Business Systems with a
                strong focus on Python, Django, Backend Development, and Full
                Stack technologies. Passionate about building efficient, clean,
                and maintainable applications while continuously improving
                technical and problem-solving skills.
              </p>
              <div className="about-stats">
                <div className="stat-item">
                  <span className="stat-number" data-target="4" data-suffix="+">
                    0
                  </span>
                  <span className="stat-label">Projects</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number" data-target="2" data-suffix="+">
                    0
                  </span>
                  <span className="stat-label">Internships</span>
                </div>
                <div className="stat-item">
                  <span
                    className="stat-number"
                    data-target="11"
                    data-suffix="+"
                  >
                    0
                  </span>
                  <span className="stat-label">Skills</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="section"
        id="skills"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// My Skills</span>
            <h2 className="section-title">
              Technologies I <span>Work With</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="skills-filter reveal">
            {[
              ["all", "All"],
              ["language", "Languages"],
              ["framework", "Frameworks"],
              ["tool", "Tools"],
              ["database", "Database"],
              ["other", "Other"],
            ].map(([value, label]) => (
              <button
                key={value}
                className={`filter-btn${filter === value ? " active" : ""}`}
                data-filter={value}
                onClick={() => setFilter(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="skills-grid">
            {skills.map(([category, icon, name, width, percentage]) => (
              <div
                key={name}
                className="skill-card reveal"
                data-category={category}
                style={{
                  display:
                    filter === "all" || filter === category ? "block" : "none",
                  animation: "fadeInUp 0.4s ease forwards",
                }}
              >
                <span className="skill-icon">
                  <i
                    className={icon}
                    style={
                      icon === "fas fa-database"
                        ? { color: "#336791" }
                        : icon === "fas fa-puzzle-piece"
                          ? { color: "#a78bfa" }
                          : undefined
                    }
                  ></i>
                </span>
                <div className="skill-name">{name}</div>
                <div className="skill-bar">
                  <div className="skill-bar-fill" data-width={width}></div>
                </div>
                <div className="skill-percentage">{percentage}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" id="projects">
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// My Projects</span>
            <h2 className="section-title">
              Things I've <span>Built</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="projects-grid">
            {[
              [
                "fas fa-shield-alt",
                "AI-Powered Security",
                "Machine Learning",
                "Online Banking Fraud Detection System",
                "Django + Python based fraud detection system using Random Forest ML model. Features real-time transaction monitoring, device/location behavior analysis, and an admin monitoring dashboard for security alerts.",
                ["Django", "Python", "Random Forest", "SQLite", "ML"],
                null,
                null,
              ],
              [
                "fas fa-university",
                "Core Banking",
                "Python Application",
                "Banking System Mini Project",
                "A core Python + MySQL banking system featuring deposit, withdraw, and balance check functionalities. Implements secure transaction handling with proper database management.",
                ["Python", "MySQL", "CLI"],
                null,
                null,
              ],
              [
                "fas fa-taxi",
                "Responsive Design",
                "Frontend",
                "Taxi Service Portfolio Website",
                "A fully responsive taxi service portfolio website built with HTML, CSS, and JavaScript. Features interactive frontend design, smooth animations, and modern UI/UX principles.",
                ["HTML", "CSS", "JavaScript"],
                null,
                null,
              ],
              [
                "fas fa-traffic-light",
                "Traffic Control System",
                "Frontend",
                "Traffic Control System",
                "Developed a responsive Traffic Control System web application featuring smart traffic signal simulation, real-time traffic monitoring concepts, and an interactive dashboard interface using HTML, CSS, and JavaScript. Designed with modern UI/UX principles and optimized for performance across multiple devices.",
                ["HTML", "CSS", "JavaScript"],
                "https://github.com/MadhanG16/Traffic-Control-System.git",
                "https://traffic-control-system-two.vercel.app/",
              ],
            ].map(
              ([
                icon,
                overlay,
                category,
                title,
                description,
                tech,
                github,
                demo,
              ]) => (
                <div className="project-card reveal" key={title}>
                  <div className="project-image">
                    <i className={`${icon} project-image-icon`}></i>
                    <div className="project-overlay">
                      <span style={{ color: "#fff", fontSize: "0.85rem" }}>
                        {overlay}
                      </span>
                    </div>
                  </div>
                  <div className="project-body">
                    <div className="project-category">{category}</div>
                    <h3 className="project-title">{title}</h3>
                    <p className="project-description">{description}</p>
                    <div className="project-tech">
                      {tech.map((item) => (
                        <span className="tech-tag" key={item}>
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a
                        href={github || "#"}
                        className="project-link github"
                        {...(github
                          ? { target: "_blank", rel: "noopener" }
                          : {})}
                      >
                        <i className="fab fa-github"></i> GitHub
                      </a>
                      <a
                        href={demo || "#"}
                        className="project-link demo"
                        {...(demo ? { target: "_blank", rel: "noopener" } : {})}
                      >
                        <i className="fas fa-external-link-alt"></i> Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="experience"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Experience</span>
            <h2 className="section-title">
              Where I've <span>Worked</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="timeline">
            {[
              [
                "May 2024 - June 2024",
                "Full Stack Intern",
                "Phoenix Softech",
                [
                  "Worked on Python-based web development projects",
                  "Frontend & backend integration using Django framework",
                  "Collaborated with the development team on real-world applications",
                  "Gained hands-on experience with full-stack development workflow",
                ],
              ],
              [
                "Internship",
                "Associate Developer Intern",
                "XploCode Infotech",
                [
                  "Worked on real-world software development projects",
                  "Collaborated with cross-functional development teams",
                  "Learned modern development practices and methodologies",
                  "Contributed to code reviews and quality assurance processes",
                ],
              ],
            ].map(([date, role, company, points]) => (
              <div className="timeline-item reveal-left" key={role}>
                <div className="timeline-dot"></div>
                <div className="timeline-date">{date}</div>
                <div className="timeline-card">
                  <h3 className="timeline-role">{role}</h3>
                  <div className="timeline-company">
                    <i className="fas fa-building"></i> {company}
                  </div>
                  <ul className="timeline-points">
                    {points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="education">
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Education</span>
            <h2 className="section-title">
              My <span>Academic Journey</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="education-grid">
            {[
              [
                "fas fa-graduation-cap",
                "B.Tech CSBS",
                "Sethu Institute of Technology",
                "CGPA: 7.37",
              ],
              [
                "fas fa-school",
                "HSC (12th)",
                "Madurai Meenakshi Matric Hr. Sec School",
                "59.9%",
              ],
              [
                "fas fa-book-reader",
                "SSLC (10th)",
                "Sri Sadhana Matric Hr. Sec School",
                "63.8%",
              ],
            ].map(([icon, degree, school, score]) => (
              <div className="education-card reveal" key={degree}>
                <div className="education-icon">
                  <i className={icon}></i>
                </div>
                <h3 className="education-degree">{degree}</h3>
                <p className="education-school">{school}</p>
                <div className="education-score">{score}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section"
        id="achievements"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Achievements</span>
            <h2 className="section-title">
              Awards &amp; <span>Certifications</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="achievements-grid">
            {[
              [
                "fas fa-camera",
                "Best First Impression Award",
                "Recognized for outstanding work in Photography, demonstrating creative vision and technical excellence in visual storytelling.",
              ],
              [
                "fas fa-certificate",
                "NPTEL Certified",
                "Successfully completed the NPTEL course on Introduction to Internet of Things (IoT), gaining foundational knowledge in IoT architecture and applications.",
              ],
            ].map(([icon, title, desc]) => (
              <div className="achievement-card reveal" key={title}>
                <div className="achievement-icon-wrapper">
                  <i className={icon}></i>
                </div>
                <div>
                  <h3 className="achievement-title">{title}</h3>
                  <p className="achievement-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="blog">
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Blog</span>
            <h2 className="section-title">
              Latest <span>Articles</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="blog-placeholder reveal">
            <div className="blog-placeholder-icon">
              <i className="fas fa-pen-nib"></i>
            </div>
            <h3>Coming Soon</h3>
            <p>
              I'm working on sharing my development journey, tutorials, and
              insights. Stay tuned!
            </p>
          </div>
        </div>
      </section>

      {/* <section
        className="section"
        id="testimonials"
        style={{ background: "var(--bg-secondary)" }}
      >
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Testimonials</span>
            <h2 className="section-title">
              What People <span>Say</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="testimonials-placeholder reveal">
            <div className="blog-placeholder-icon">
              <i className="fas fa-comments"></i>
            </div>
            <h3>Testimonials Coming Soon</h3>
            <p>
              Feedback from colleagues, mentors, and collaborators will be
              featured here.
            </p>
          </div>
        </div>
      </section> */}

      <section className="section" id="contact">
        <div className="section-container">
          <div className="section-header reveal">
            <span className="section-subtitle">// Get In Touch</span>
            <h2 className="section-title">
              Let's <span>Connect</span>
            </h2>
            <div className="section-line"></div>
          </div>
          <div className="contact-grid">
            <div className="contact-info reveal-left">
              {[
                ["fas fa-envelope", "Email", "madhang.1608@gmail.com"],
                ["fas fa-phone", "Phone", "+91 9344965801"],
                ["fas fa-map-marker-alt", "Location", "Madurai, Tamil Nadu"],
              ].map(([icon, label, value]) => (
                <div className="contact-info-card" key={label}>
                  <div className="contact-icon-wrapper">
                    <i className={icon}></i>
                  </div>
                  <div>
                    <div className="contact-info-label">{label}</div>
                    <div className="contact-info-value">{value}</div>
                  </div>
                </div>
              ))}
              <div className="contact-social">
                <a
                  href="https://www.linkedin.com/in/madhan1608"
                  target="_blank"
                  rel="noopener"
                  className="social-icon"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="https://github.com/MadhanG16"
                  target="_blank"
                  rel="noopener"
                  className="social-icon"
                  aria-label="GitHub"
                >
                  <i className="fab fa-github"></i>
                </a>
                <a
                  href="https://www.instagram.com/__.mxxthxn.__?igsh=ZmF2ZDdhNnM0aGc2"
                  target="_blank"
                  rel="noopener"
                  className="social-icon"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="mailto:madhang.1608@gmail.com"
                  className="social-icon"
                  aria-label="Gmail"
                >
                  <i className="fas fa-envelope"></i>
                </a>
              </div>
            </div>
            <div className="contact-form-wrapper reveal-right">
              <form id="contact-form" onSubmit={submitForm}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="form-input"
                    placeholder="John Doe"
                    required
                    minLength="2"
                    value={form.name}
                    onChange={setField}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-input"
                    placeholder="john@example.com"
                    required
                    value={form.email}
                    onChange={setField}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project or just say hello..."
                    required
                    minLength="10"
                    value={form.message}
                    onChange={setField}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="btn-send"
                  id="submit-btn"
                  disabled={sending}
                >
                  {sending ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i> Sending...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane"></i> Send Message
                    </>
                  )}
                </button>
                <div
                  className={`form-message${formStatus.visible ? ` ${formStatus.type}` : ""}`}
                  id="form-message"
                  style={{ display: formStatus.visible ? "block" : "none" }}
                >
                  {formStatus.text}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
