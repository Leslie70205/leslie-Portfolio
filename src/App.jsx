import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownRight, ArrowRight, Github, Linkedin, Mail, Menu, X,
  Code2, Layers3, GraduationCap, BriefcaseBusiness, ExternalLink,
  Sparkles, Award, Globe2
} from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'SyncSpace',
    type: 'COLLABORATIVE WORKSPACE MANAGEMENT SYSTEM',
    description: 'A web-based collaboration platform designed to improve communication, task management and productivity among users. The project includes responsive interfaces, backend functionality and a managed database, with ongoing feature and user-experience improvements.',
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    status: 'IN DEVELOPMENT'
  }
];

const skills = [
  { group: 'PROGRAMMING & WEB', items: ['Python', 'JavaScript', 'HTML', 'CSS', 'Flask'] },
  { group: 'DATABASE & TOOLS', items: ['SQL', 'Git & GitHub', 'Microsoft Office Suite', 'Google Workspace'] },
  { group: 'PROFESSIONAL SKILLS', items: ['Teamwork & Collaboration', 'Problem-solving', 'Communication', 'Time Management', 'Leadership & Coordination'] }
];

const experience = [
  {
    period: 'OCT 2025 — JAN 2026',
    role: 'Teacher',
    organisation: 'Dzenot Imperial Schools · Tema',
    points: [
      'Planned and delivered engaging lessons, adapting teaching methods to students’ learning needs.',
      'Assessed student performance, provided constructive feedback and maintained accurate academic records.',
      'Integrated technology into classroom instruction and supported digital literacy and problem-solving.'
    ]
  },
  {
    period: 'OCT 2024 — JAN 2025',
    role: 'Laboratory Technician',
    organisation: 'Dzenot Imperial Schools · Tema',
    points: [
      'Maintained and configured computer laboratory equipment for practical lessons.',
      'Installed and updated software, diagnosed hardware and software issues, and provided technical support.',
      'Managed laboratory equipment records and promoted a safe, organized learning environment.'
    ]
  }
];

const education = [
  { period: '2023 — PRESENT', school: 'University of Mines and Technology (UMaT)', qualification: 'BSc Information Systems and Technology', detail: 'Relevant coursework: Information Systems and Cybersecurity, Business Process Re-engineering, Web Programming, ICT for Development, and Artificial Intelligence in Engineering.' },
  { period: '2021 — 2023', school: 'Okuapemman School · Okropong-Akuapem', qualification: 'West Africa Senior School Certificate Examination', detail: 'Programme: General Science.' },
  { period: '2008 — 2020', school: 'Job School Complex · Tema', qualification: 'Basic Education Certificate Examination', detail: 'Programme: General Education. Distinction: Best Mathematical Student.' }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main id="top">
      <div className="noise" />
      <nav className="nav shell">
        <a className="brand" href="#top" onClick={closeMenu}><span className="brand-mark">L.</span><span>LESLIE ADJETEY</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21}/> : <Menu size={21}/>}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Projects</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#contact" onClick={closeMenu} className="nav-cta">Let's talk <ArrowUpRightIcon /></a>
        </div>
      </nav>

      <section className="hero shell">
        <motion.div className="hero-copy" initial={{opacity:0, y:24}} animate={{opacity:1, y:0}} transition={{duration:.7}}>
          <div className="eyebrow"><span className="status-dot"/> INFORMATION SYSTEMS & TECHNOLOGY</div>
          <h1>Technology<br/><span className="outline-text">with purpose</span><br/>and people<span className="accent">.</span></h1>
          <p className="hero-lede">I’m <strong>Leslie Adjei-Nabrah Adjetey</strong>, an Information Systems and Technology student interested in software development, web technologies and practical digital solutions.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <ArrowRight size={16}/></a>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{opacity:0, scale:.94}} animate={{opacity:1, scale:1}} transition={{duration:.8, delay:.15}}>
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="art-core">
            <div className="core-top"><span>IST / 001</span><Sparkles size={15}/></div>
            <div className="code-glyph"><span>&lt;</span><i>/</i><span>&gt;</span></div>
            <div className="core-bottom"><span>LEARN → BUILD</span><span className="core-live">● CURIOUS</span></div>
          </div>
          <div className="floating-card card-a"><Code2 size={17}/><span>Build practical solutions</span></div>
          <div className="floating-card card-b"><Layers3 size={17}/><span>Think in systems</span></div>
          <div className="art-index">FIG 01 — INFORMATION TECHNOLOGY</div>
        </motion.div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"/></div>
      </section>

      <section className="intro-strip">
        <div className="shell strip-inner"><span>CURIOUS BY NATURE</span><span className="strip-star">✳</span><span>PROBLEM-SOLVING</span><span className="strip-star">✳</span><span>ALWAYS LEARNING</span></div>
      </section>

      <section className="section shell" id="about">
        <div className="section-label"><span>01 / ABOUT</span><span className="label-line"/></div>
        <div className="about-grid">
          <h2>Learning today.<br/>Building for<br/><em>tomorrow.</em></h2>
          <div className="about-copy">
            <p className="large-copy">An Information Technology student with training in software development, web technologies and computer systems.</p>
            <p>Skilled in programming, problem-solving, database management and developing user-focused digital solutions. Interested in applying technical knowledge and creativity to technology-driven projects.</p>
            <p>Currently pursuing a Bachelor of Science in Information Systems and Technology at the University of Mines and Technology (UMaT), Tarkwa.</p>
            <a className="underlined-link" href="#education">Explore my background <ArrowUpRightIcon /></a>
          </div>
        </div>
      </section>

      <section className="section work-section" id="work">
        <div className="shell">
          <div className="section-label"><span>02 / PROJECT</span><span className="label-line"/></div>
          <div className="work-heading"><h2>Work in<br/><em>progress.</em></h2><p>A featured software development project<br/>from my current learning journey.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                </div>
                <div className="project-side"><span className="project-status">{project.status}</span><a href="#contact" aria-label={`Ask about ${project.name}`}><ArrowUpRightIcon /></a></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section shell" id="experience">
        <div className="section-label"><span>03 / EXPERIENCE</span><span className="label-line"/></div>
        <div className="skills-heading"><h2>Learning through<br/><em>experience.</em></h2><p>Professional roles combining<br/>technical support and education.</p></div>
        <div className="timeline">
          {experience.map((job) => <article className="timeline-item" key={job.role}>
            <div className="timeline-period">{job.period}</div>
            <div className="timeline-content"><h3>{job.role}</h3><div className="project-type">{job.organisation}</div><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div>
          </article>)}
        </div>
      </section>

      <section className="section work-section" id="education">
        <div className="shell">
          <div className="section-label"><span>04 / EDUCATION</span><span className="label-line"/></div>
          <div className="work-heading"><h2>Academic<br/><em>foundation.</em></h2><p>Education and selected coursework<br/>supporting my technology journey.</p></div>
          <div className="education-list">
            {education.map((item) => <article className="education-row" key={item.school}>
              <div className="timeline-period">{item.period}</div>
              <div><h3>{item.school}</h3><p className="education-qualification">{item.qualification}</p><p>{item.detail}</p></div>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section shell" id="skills">
        <div className="section-label"><span>05 / TOOLKIT</span><span className="label-line"/></div>
        <div className="skills-heading"><h2>Skills for the<br/><em>journey.</em></h2><p>Technical capabilities and strengths<br/>listed in my current CV.</p></div>
        <div className="skills-grid">
          {skills.map((skill, i) => <div className="skill-card" key={skill.group}>
            <div className="skill-card-top"><span>0{i+1}</span><span className="skill-icon">{i===0?<Code2 size={19}/>:i===1?<Layers3 size={19}/>:<BriefcaseBusiness size={19}/>}</span></div>
            <h3>{skill.group}</h3>
            <div className="skill-items">{skill.items.map(item => <span key={item}>{item}</span>)}</div>
          </div>)}
        </div>
        <div className="extra-grid">
          <div className="extra-card"><Award/><h3>Workshops & events</h3><p><strong>Machine Learning with R/Python Workshop</strong><br/>Ghana Atomic Energy Commission · 6–10 November 2024</p><p><strong>9th Innovation and Career Fair 2025</strong><br/>UMaT · 27 June 2025</p></div>
          <div className="extra-card"><Globe2/><h3>Languages</h3><p>English — Fluent<br/>Ga — Fluent<br/>Twi — Conversational</p><h3 className="interest-title">Interests</h3><p>Emerging technologies, coding, UI/UX design, technology research, basketball and gaming.</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="shell contact-inner">
          <div className="section-label"><span>06 / CONTACT</span><span className="label-line"/></div>
          <p className="contact-kicker">HAVE AN OPPORTUNITY OR PROJECT?</p>
          <h2>Let’s build<br/><em>something useful.</em></h2>
          <a className="contact-email" href="mailto:lesliemcjaden@gmail.com">lesliemcjaden@gmail.com <ArrowUpRightIcon /></a>
          <p className="contact-location">Tema, Ghana · P. O. Box 32, Presby Church</p>
          <div className="contact-bottom">
            <span>OPEN TO LEARNING & OPPORTUNITIES</span>
            <div className="socials">
              <a href="https://www.linkedin.com/in/leslie-adjei-nabrah-165811308" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href="mailto:lesliemcjaden@gmail.com" aria-label="Email"><Mail/></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer shell"><a className="brand" href="#top"><span className="brand-mark">L.</span><span>LESLIE ADJETEY</span></a><span>DESIGNED & BUILT WITH CURIOSITY</span><span>© {new Date().getFullYear()} ALL RIGHTS RESERVED</span></footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ExternalLink size={15} />;
}

export default App;
