import React, { useState } from "react";

const skills = [
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS"] },
  { title: "Backend", items: ["Node.js", "PHP", "REST APIs", "API integration"] },
  { title: "Database", items: ["MySQL", "MySQL Workbench", "Relational data", "Firebase"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Flutter"] },
];


const projects = [
  {
    number: "01",
    label: "INDUSTRIAL INTERNSHIP – SAINS",
    title: "SALeMS Legalis — Legislation Management System",
    description:
      "SALeMS Legalis is a digital legislation management system developed to support the management, maintenance and publication of Sarawak legislation. During my industrial internship at Sarawak Information Systems Sdn. Bhd. (SAINS), I contributed to developing and enhancing several system modules, focusing on frontend development, backend API integration and database operations.",
    image: `${import.meta.env.BASE_URL}image/projects/salems-1.png`,
    points: [
      "Compare Versions – Developed functionality to compare different legislation versions using Inline View and Split View, with visual highlighting for added, removed and modified content.",
      "Version History – Enhanced the display of legislation version records and identification of the current version.",
      "Internal Notes – Developed functionality to add and store internal notes associated with individual legislation sections.",
      "Citation – Implemented and integrated citation functionality to identify and handle citation references within legislation content.",
      "Roll of Advocates – Contributed to advocate management features, including adding, editing, searching and displaying advocate records.",
      "API Integration – Developed and integrated PHP backend APIs with frontend components and MySQL database operations.",
      "Testing and Debugging – Performed functional testing, resolved errors and improved user interface consistency."
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PHP",
      "MySQL",
      "Postman"
    ],
    github: "",
    tone: "blue",
    visual: "compare"
  },
  {
    number: "02",
    label: "DEGREE FINAL YEAR PROJECT",
    title: "RECLAIM — Smart Lost & Found System for University Life",
    description:
      "RECLAIM is a web-based lost and found management system developed to help university students and staff report, search for and recover lost belongings. It uses a Smart Matching Technique to identify potential matches between lost and found items, making the recovery process more organised, efficient and secure.",
    image: `${import.meta.env.BASE_URL}image/projects/reclaim.png`,
    points: [
      "Lost & Found Reporting – Allows students and staff to submit lost and found item reports with descriptions, images, categories, time and location.",
      "Smart Matching Technique – Identifies potential matches between lost and found reports using item categories, keywords, images, time and location.",
      "Item Search – Enables users to search, browse and view detailed information about reported items.",
      "Claim Management – Allows users to submit claims for lost belongings.",
      "Administrator Management – Enables administrators to approve reports, verify ownership claims and coordinate item returns.",
      "Notifications – Notifies users when potential matches or relevant updates are available.",
      "User Management – Supports user registration, login and profile management."
    ],
    stack: [
      "PHP",
      "MySQL",
      "Kotlin",
      "Retrofit",
      "OkHttp"
    ],
    github: "https://github.com/jovisystem-jo/reclaim-system",
    tone: "green",
    visual: "records"
  },
  {
    number: "03",
    label: "IT PROJECT – PRESS METAL SARAWAK",
    title: "Network Upgrade Project",
    description:
      "Participated in a network infrastructure upgrade project at Press Metal Sarawak Sdn. Bhd. from October 2023 to January 2024. The project aimed to replace legacy network equipment, improve connectivity and enhance network performance across the company's departments.",
    image: `${import.meta.env.BASE_URL}image/projects/network.jpeg`,
    points: [
      "Network Planning – Supported the planning and scheduling of network upgrade activities.",
      "Hardware Upgrade – Involved in replacing legacy network switches and upgrading network infrastructure.",
      "Network Implementation – Supported the installation and configuration of network devices and cabling.",
      "Connectivity Testing – Assisted in connecting network endpoints and testing network connectivity.",
      "Network Improvement – Contributed to improving network performance and connectivity across 21 departments.",
      "Project Outcome – Successfully completed the network upgrade within the project timeline, improving network efficiency and addressing slow connectivity issues."
    ],
    stack: [
      "Network Infrastructure",
      "Network Switches",
      "Ethernet",
      "Wi-Fi",
      "IT Support",
      "Network Troubleshooting"
    ],
    github: "",
    tone: "blue",
    visual: "network"
  },
  {
    number: "04",
    label: "DIPLOMA FINAL YEAR PROJECT",
    title: "AgroShare — Agricultural Barter Mobile Application",
    description:
      "AgroShare is a community-based mobile application developed to connect small-scale farmers through an agricultural barter system. It allows farmers to exchange agricultural products directly, share farming information and communicate with other farmers without relying on middlemen.",
    image: `${import.meta.env.BASE_URL}image/projects/agroshare.jpeg`,
    points: [
      "Agricultural Product Exchange – Allows farmers to upload product posts and exchange agricultural products through a barter system.",
      "Community Groups – Enables users to create, search, join and leave farming communities.",
      "Communication – Provides posting and chatting features for sharing agricultural information and discussing farming activities.",
      "Location-Based Search – Helps users find agricultural products based on location.",
      "Profile Management – Allows users to manage their profiles and upload profile pictures.",
      "Authentication – Supports user registration, email verification and secure login."
    ],
    stack: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Realtime Database",
      "Firebase Storage"
    ],
    github: "https://github.com/jovisystem-jo/AgroShare-FYP",
    tone: "purple",
    visual: "notes"
  }
];


function TagList({ items }) {
  return <div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>;
}

function ProjectVisual({ type, tone, image, title }) {
  return (
    <div className={`project-visual ${tone}`}>
      {image ? (
        <img
          src={image}
          alt={`${title} project preview`}
          className="project-image"
          loading="lazy"
        />
      ) : (
        <div className="mock-window">
          <div className="mock-top">
            <i /><i /><i />
            <span>workspace / overview</span>
          </div>
          <div className="mock-layout">
            <div className="mock-sidebar">
              <b /><b /><b /><b /><b />
            </div>
            <div className="mock-main">
              <div className="mock-heading" />
              {type === "compare" ? (
                <div className="mock-columns"><div /><div /></div>
              ) : type === "records" ? (
                <>
                  <div className="mock-search" />
                  <div className="mock-table"><i /><i /><i /><i /></div>
                </>
              ) : type === "history" ? (
                <div className="mock-timeline"><i /><i /><i /></div>
              ) : (
                <div className="mock-note"><i /><i /><i /><i /></div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState("");

  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submitContact(event) {
    event.preventDefault();
    setSending(true);
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to submit your message.");
      setFeedback("Thanks! Your message has been received by this demo server.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setFeedback(error.message || "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <nav className="container nav">
          <a className="brand" href="#home" onClick={closeMenu}>JODY ADILLA PAU<span>.</span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">☰</button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {[["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"]].map(([label, href]) =>
              <a key={href} href={href} onClick={closeMenu}>{label}</a>
            )}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk ↗</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> Open to Software Engineering opportunities</div>
            <p className="overline">SOFTWARE ENGINEERING · WEB/MOBILE DEVELOPMENT</p>
            <h1>Building useful ideas into <span>digital experiences.</span></h1>
            <p className="lead">Hi, I'm <strong>Jody Adilla</strong> — a Software Engineering student and web developer interested in building reliable, user-friendly applications. I enjoy working across the frontend, backend and database layers to turn real problems into practical solutions.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <span>↗</span></a>
              <a className="button secondary" href="#contact">Get in touch</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/jovisystem-jo" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://www.linkedin.com/in/jodyadilla" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="mailto:jodyadilla442@gmail.com">Email ↗</a>
            </div>
          </div>
          <aside className="intro-card">
            <div className="avatar">
              <img src={`${import.meta.env.BASE_URL}image/projects/profile.jpeg`} alt="My profile photo" />
            </div>
            <p className="card-eyebrow">A LITTLE INTRODUCTION</p>
            <h2>Software Engineer in progress.</h2>
            <p>Focused on web/mobile application development, thoughtful interfaces and solving problems through technology.</p>
            <div className="stat-grid">
              <div><strong>Full-Stack</strong><span>Development interest</span></div>
              <div><strong>UTHM</strong><span>Software Engineering</span></div>
            </div>
          </aside>
        </section>

        <section className="section container" id="about">
          <div className="section-heading"><div><p className="eyebrow">01 / ABOUT</p><h2>A bit about me.</h2></div><p>Curious by nature, practical in approach, and always learning something new.</p></div>
          <div className="about-grid">
            <article className="surface about-copy">
              <p>I'm pursuing a <strong>Bachelor of Software Engineering (Honours) at Universiti Tun Hussein Onn Malaysia (UTHM)</strong>. My academic journey and industrial internship have helped me build a foundation in software development, system functionality and collaborative problem-solving.</p>
              <p>During my internship at <strong>Sarawak Information Systems Sdn. Bhd. (SAINS)</strong>, I contributed to features for an enterprise legislation management system. I worked with frontend components, backend APIs and MySQL data, gaining experience in how software is developed and improved in a professional environment.</p>
              <p>I'm especially interested in web development and creating digital products that are clear, useful and dependable.</p>
            </article>
            <article className="surface focus-card">
              {[
                ["⌘", "Web application development", "Responsive interfaces and features"],
                ["↔", "API integration", "Connecting frontend and backend services"],
                ["▤", "Database management", "Relational data and MySQL"],
                ["✦", "Continuous learning", "Exploring better ways to build software"]
              ].map(([icon, title, desc]) => <div className="focus-row" key={title}><span>{icon}</span><div><strong>{title}</strong><small>{desc}</small></div></div>)}
            </article>
          </div>
        </section>

        <section className="section section-soft" id="skills">
          <div className="container">
            <div className="section-heading"><div><p className="eyebrow">02 / TOOLKIT</p><h2>Tools I work with.</h2></div><p>Technologies I've used in academic work and practical development.</p></div>
            <div className="skills-grid">{skills.map(group => <article className="surface skill-card" key={group.title}><h3>{group.title}</h3><TagList items={group.items} /></article>)}</div>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-heading"><div><p className="eyebrow">03 / SELECTED WORK</p><h2>Projects & contributions.</h2></div><p>A selection of development work reflecting real application features and workflows.</p></div>
          <div className="projects-grid">
            {projects.map((project) => {
              const isExpanded = expandedProject === project.number;

              return (
                <article className="surface project-card" key={project.number}>
                  <ProjectVisual
                    type={project.visual}
                    tone={project.tone}
                    image={project.image}
                    title={project.title}
                  />

                  <div className="project-content">
                    <div className="project-meta">
                      <span>PROJECT {project.number}</span>
                      <small>{project.label}</small>
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    {isExpanded && (
                      <div className="project-details">
                        <h4>Key Features & Contributions</h4>

                        <ul>
                          {project.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        <h4>Technologies Used</h4>
                        <TagList items={project.stack} />

                        {project.github && (
                          <a
                            className="project-link"
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View on GitHub ↗
                          </a>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      className="read-more-button"
                      onClick={() =>
                        setExpandedProject(isExpanded ? null : project.number)
                      }
                      aria-expanded={isExpanded}
                    >
                      {isExpanded ? "Show Less ↑" : "Read More →"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="confidentiality-note">Project summaries describe internship contributions. Only publish approved screenshots, links and technical details. These preview graphics are illustrative mockups, not screenshots from the production system.</p>
        </section>
        
        <section className="section section-soft" id="experience">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">04 / EXPERIENCE & EDUCATION</p>
                <h2>My journey so far.</h2>
              </div>
              <p>A journey of learning, gaining experience and growing in technology.</p>
            </div>

            <div className="surface journey-card">
              {/* 01 - Latest: SAINS Internship */}
              <div className="journey-item">
                <div className="journey-date">
                  INDUSTRIAL TRAINING
                  <br />
                  <span>Aug 2026 – Present</span>
                </div>
                <div className="journey-detail">
                  <h3>Software Developer</h3>
                  <p className="muted">
                    Sarawak Information Systems Sdn. Bhd. (SAINS) · Kuching, Sarawak
                  </p>
                  <ul>
                    <li>Contributed to the development and enhancement of the SALeMS Legalis legislation management system.</li>
                    <li>Developed frontend features using Next.js, React and TypeScript.</li>
                    <li>Implemented and integrated backend functionality using PHP and MySQL.</li>
                    <li>Worked on Compare Versions, Internal Notes and Citation features.</li>
                    <li>Performed API testing, debugging and UI improvements.</li>
                  </ul>
                </div>
              </div>

              {/* 02 - Degree */}
              <div className="journey-item">
                <div className="journey-date">
                  EDUCATION
                  <br />
                  <span>Mar 2024 – Jan 2027</span>
                </div>
                <div className="journey-detail">
                  <h3>
                    Bachelor's Degree in Computer Science
                    (Software Engineering) with Honours
                  </h3>
                  <p className="muted">
                    Universiti Tun Hussein Onn Malaysia (UTHM)
                  </p>
                  <p className="muted">CGPA: 3.61</p>
                  <ul>
                    <li>Studied software engineering, application development and system design.</li>
                    <li>Developed Reclaim, a Smart Lost & Found system, as the final-year project.</li>
                  </ul>
                </div>
              </div>

              {/* 03 - Press Metal Internship */}
              <div className="journey-item">
                <div className="journey-date">
                  INDUSTRIAL TRAINING
                  <br />
                  <span>Jul 2023 – Jan 2024</span>
                </div>
                <div className="journey-detail">
                  <h3>IT Technician</h3>
                  <p className="muted">Press Metal Sarawak Sdn. Bhd. · Mukah, Sarawak</p>
                  <ul>
                    <li>Assisted in implementing Cisco Meraki System Manager for device and network management.</li>
                    <li>Contributed to vendor management digitalisation.</li>
                    <li>Participated in the Inventory Improvement Project.</li>
                    <li>Supported network infrastructure upgrade activities.</li>
                  </ul>
                </div>
              </div>

              {/* 04 - Diploma */}
              <div className="journey-item education">
                <div className="journey-date">
                  EDUCATION
                  <br />
                  <span>Aug 2021 – Jan 2024</span>
                </div>
                <div className="journey-detail">
                  <h3>Diploma in Information Technology</h3>
                  <p className="muted">
                    Universiti Tun Hussein Onn Malaysia (UTHM)
                  </p>
                  <p className="muted">
                    CGPA: 3.66 · Vice-Chancellor's Award
                  </p>
                  <ul>
                    <li>Developed AgroShare as my diploma final-year project.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section className="section container" id="resume">
          <div className="section-heading">
            <div>
              <p className="eyebrow">05 / MY RESUME</p>
              <h2>My professional profile.</h2>
            </div>
            <p>A closer look at my professional background and qualifications.</p>
          </div>

          <div className="resume-viewer">
            <div className="resume-toolbar">
              <div className="resume-file-info">
                <div className="resume-file-icon">
                  <span>PDF</span>
                </div>
                <div>
                  <h3>Jody_Adilla_Resume.pdf</h3>
                  <p>Curriculum Vitae · PDF Document</p>
                </div>
              </div>

              <div className="resume-actions">
                <a
                  href={`${import.meta.env.BASE_URL}document/Resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resume-open-button"
                >
                  Open PDF ↗
                </a>

                <a
                  href="/document/Resume.pdf"
                  download="Jody_Adilla_Resume.pdf"
                  className="resume-download-button"
                >
                  Download ↓
                </a>
              </div>
            </div>

            <div className="resume-document">
              <iframe
                src={`${import.meta.env.BASE_URL}document/Resume.pdf#toolbar=1&navpanes=0&view=FitH`}
                title="Jody Adilla Resume"
                loading="lazy"
              />
            </div>

            <div className="resume-footer">
              <span>JODY ADILLA ANAK PAU</span>
              <span>MY PROFESSIONAL RESUME</span>
            </div>
          </div>
        </section>

        <section className="section container" id="contact">
          <div className="contact-panel">
            <div><p className="eyebrow">05 / CONTACT</p><h2>Have a project or opportunity in mind?</h2><p>I'm happy to connect, learn and explore opportunities in software engineering and web development.</p></div>
            <form className="contact-form" onSubmit={submitContact}>
              <label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Name" /></label>
              <label>Email address<input name="email" type="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label>
              <label>Message<textarea name="message" value={form.message} onChange={update} required rows="4" placeholder="Tell me a little about your message..." /></label>
              <button className="button form-button" type="submit" disabled={sending}>{sending ? "Sending..." : "Send message ↗"}</button>
              {feedback && <p className="form-feedback" role="status">{feedback}</p>}
              <p className="form-hint">Demo form: the Node.js server validates and logs submissions. Connect an email service to receive messages in your inbox.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="container footer"><span>© {new Date().getFullYear()} JA. Built with curiosity and code.</span><div><a href="#home">Back to top ↑</a><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></div></footer>
    </>
  );
}

export default App;
