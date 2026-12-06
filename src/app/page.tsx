"use client";

import { useCallback, useEffect, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Award,
  BookOpen,
  ExternalLink,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Wrench,
} from "lucide-react";
import Navigation from "@/components/navigation";
import ProjectDialog from "@/components/project-dialog";
import SectionHeading from "@/components/section-heading";
import { credentials, projects, skills, type Project } from "@/lib/data";

const linkedinUrl = "https://www.linkedin.com/in/harshakvp/";
const githubUrl = "https://github.com/harshakvp";
const notionPortfolioUrl = "https://www.notion.so/HARSHAK-V-P-4f4889ae8ebf4c05a5790637c39213ba";
const emailAddress = "harshakvp.contact@gmail.com";

function ProjectRow({ project, index, onDetails }: { project: Project; index: number; onDetails: (project: Project) => void }) {
  const reversed = index % 2 === 1;
  return (
    <article className={`project-row ${reversed ? "project-row-reversed" : ""}`}>
      <div className="project-visual">
        <div className="project-image-frame">
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            sizes="(max-width: 760px) 100vw, 48vw"
            className="project-image"
          />
          <span className="image-index">{project.number} / 05</span>
        </div>
        <div className="image-caption">
          <span>{project.category}</span>
          {project.status && <span className="status-dot"><i />{project.status}</span>}
        </div>
      </div>

      <div className="project-copy">
        <div className="project-meta">
          <span>PROJECT {project.number}</span>
          <span>{project.duration}</span>
        </div>
        <h3>{project.title}</h3>
        <p className="project-overview">{project.overview}</p>
        <div className="project-evidence">
          <div>
            <span className="mini-label">OBJECTIVE</span>
            <p>{project.objective}</p>
          </div>
          <div>
            <span className="mini-label">CONTRIBUTION</span>
            <p>{project.contributions.slice(0, 2).join(" ")}</p>
          </div>
          <div>
            <span className="mini-label">RESULT / STATUS</span>
            <p>{project.results[0]}</p>
          </div>
        </div>
        {project.tools.length > 0 && (
          <div className="tag-list project-tags" aria-label="Software and tools used">
            {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
          </div>
        )}
        <div className="project-actions">
          <button type="button" className="text-action" onClick={() => onDetails(project)}>
            View details <ArrowUpRight size={15} />
          </button>
          {project.github ? (
            <a className="github-link" href={project.github} target="_blank" rel="noreferrer">
              <Github size={15} /> GitHub <ArrowUpRight size={14} />
            </a>
          ) : project.resource ? (
            <a className="github-link" href={project.resource.url} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> Design file <ArrowUpRight size={14} />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showTop, setShowTop] = useState(false);
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formMessage, setFormMessage] = useState("");

  const closeProject = useCallback(() => setSelectedProject(null), []);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 620);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = `Portfolio enquiry from ${formName.trim()}`;
    const body = `Name: ${formName.trim()}\nEmail: ${formEmail.trim()}\n\n${formMessage.trim()}`;
    window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-white" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" className="min-h-screen">
        <section id="top" className="hero-section page-wrap" aria-labelledby="hero-title">
          <div className="hero-main">
            <div className="hero-copy">
              <span className="eyebrow hero-eyebrow"><i />ELECTRICAL & ELECTRONICS ENGINEERING <span className="eyebrow-separator">/</span> VIT VELLORE</span>
              <h1 id="hero-title">HARSHAK<br /><span>V P</span></h1>
              <p className="hero-role">Final-year B.Tech Electrical & Electronics Engineering student</p>
              <p className="hero-intro">
                Focused on power electronics, electric drives, embedded hardware and electrical design — bringing a hands-on, systems-minded approach to turning circuit concepts into practical engineering solutions.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore projects <ArrowDown size={16} /></a>
                <a className="button button-outline" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <ExternalLink size={15} /></a>
                <a className="resume-download-link" href="/resume.pdf" download="Harshak-VP-Resume.pdf"><Download size={14} /> Download</a>
              </div>
              <div className="hero-socials">
                <a href={linkedinUrl} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
                <a href={githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
                <a href={`mailto:${emailAddress}`}><Mail size={16} /> Email <ArrowUpRight size={13} /></a>
              </div>
            </div>
            <div className="hero-image-column">
              <div className="hero-image-wrap">
                <Image src="/images/profile.webp" alt="Professional portrait of Harshak V P" fill priority sizes="(max-width: 760px) 80vw, 36vw" className="hero-image" />
              </div>
              <div className="hero-geometry" aria-hidden="true">✳</div>
            </div>
          </div>
          <div className="hero-bottomline">
            <span>Vellore, Tamil Nadu, India</span>
            <span>Open to core engineering opportunities</span>
            <a href="#about">Scroll to explore <ArrowDown size={13} /></a>
          </div>
        </section>

        <section id="about" className="about-section section-pad">
          <div className="page-wrap about-grid">
            <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Engineering that moves from analysis to implementation." number="01" />
            <div className="about-copy">
              <p className="about-lead">
                I am a final-year Electrical and Electronics Engineering student at <strong>Vellore Institute of Technology</strong>, drawn to engineering problems where power conversion, control and hardware meet.
              </p>
              <p>
                I enjoy taking a design from analysis to implementation — deriving converter behaviour, developing motor-control firmware, designing PCBs, interfacing sensors and validating systems on the bench. My work spans power electronics, electric drives, embedded hardware and electrical measurement, complemented by industrial exposure to substation operations, HT/LT distribution and protection systems.
              </p>
              <div className="about-focus">
                <span>AREAS OF INTEREST</span>
                <p>Power Electronics <b>·</b> Electric Drives <b>·</b> Embedded Hardware <b>·</b> Electrical Design <b>·</b> Power Systems Engineering <b>·</b> Renewable Energy</p>
              </div>
            </div>
          </div>
        </section>

        <section id="highlights" className="highlights-section page-wrap">
          <div className="highlight-intro">
            <span className="eyebrow"><i />ACADEMIC SNAPSHOT</span>
            <p>Consistent academic performance, supported by hands-on project work.</p>
          </div>
          <div className="stats-grid">
            <div className="stat-cell"><strong>9.63<span>/10</span></strong><small>CGPA</small></div>
            <div className="stat-cell"><strong>05</strong><small>ENGINEERING PROJECTS</small></div>
            <div className="stat-cell"><strong>01</strong><small>INDUSTRIAL INTERNSHIP</small></div>
            <div className="stat-cell"><strong>03<span>rd</span></strong><small>EEE RANK · 2025–26</small></div>
          </div>
        </section>

        <section id="projects" className="projects-section section-pad">
          <div className="page-wrap">
            <div className="projects-intro-row">
              <SectionHeading eyebrow="SELECTED ENGINEERING WORK" title="Built, analysed & implemented." description="A closer look at the systems I have designed, programmed, simulated and measured." number="02" />
              <div className="project-count"><strong>05</strong><span>PROJECTS<br />FEATURED</span></div>
            </div>
            <div className="projects-list">
              {projects.map((project, index) => (
                <ProjectRow key={project.number} project={project} index={index} onDetails={setSelectedProject} />
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="experience-section section-pad">
          <div className="page-wrap">
            <SectionHeading eyebrow="INDUSTRIAL EXPERIENCE" title="Learning from live electrical systems." description="Practical exposure to industrial distribution, substation equipment and engineering documentation." number="03" />
            <div className="experience-layout">
              <div className="experience-image-wrap">
                <Image src="/images/internship-sve.jpeg" alt="SVE Energy internship identification badge and company lanyard; personal badge details are obscured" fill sizes="(max-width: 760px) 100vw, 42vw" className="experience-image" />
                <span className="experience-image-caption">SVE ENERGY PVT. LTD. <i /> MAY — JUN 2025</span>
              </div>
              <div className="experience-content">
                <div className="experience-meta"><span>CHENNAI, TAMIL NADU</span><span>2 MONTHS</span></div>
                <h3>Substation Engineering Intern</h3>
                <p className="experience-company">SVE Energy Pvt. Ltd. <span>·</span> May – June 2025</p>
                <p className="experience-summary">Assisted with operation and maintenance activities at a 33 kV industrial substation, monitoring electrical parameters and voltage regulation while gaining exposure to transformers, distribution systems and protection equipment.</p>
                <div className="experience-columns">
                  <div>
                    <span className="mini-label">EQUIPMENT & SYSTEMS</span>
                    <ul>
                      <li>Power transformers, OLTC and RTCC panels</li>
                      <li>DG synchronisation and utility-to-DG load transfer</li>
                      <li>VCB, ACB, MCCB and MCB protection devices</li>
                      <li>HT/LT distribution and switching operations</li>
                    </ul>
                  </div>
                  <div>
                    <span className="mini-label">ENGINEERING EXPOSURE</span>
                    <ul>
                      <li>Reviewed industrial single-line diagrams</li>
                      <li>Prepared residential SLDs and load sheets using AutoCAD</li>
                      <li>Observed cable laying, bus duct routing and earthing</li>
                      <li>Supported preventive maintenance and fault troubleshooting</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="skills-section section-pad">
          <div className="page-wrap">
            <SectionHeading eyebrow="TECHNICAL TOOLKIT" title="Engineering skills, organised by discipline." description="A structured view of the platforms, methods, software and interfaces used across my work." number="04" />
            <div className="skills-grid">
              {skills.map((group) => (
                <article className="skill-group" key={group.number}>
                  <div className="skill-group-top"><span>{group.number}</span><Wrench size={16} strokeWidth={1.5} /></div>
                  <h3>{group.title}</h3>
                  <div className="skill-subgroups">
                    {group.groups.map((subgroup) => (
                      <div className="skill-subgroup" key={subgroup.label}>
                        <span className="skill-subgroup-label">{subgroup.label}</span>
                        <div className="skill-items">{subgroup.items.map((item) => <span key={item}>{item}</span>)}</div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="credentials" className="credentials-section section-pad">
          <div className="page-wrap credentials-grid">
            <div>
              <SectionHeading eyebrow="CERTIFICATIONS" title="Learning beyond the syllabus." number="05" />
              <div className="credential-list">
                {credentials.map((item, index) => (
                  <article className="credential-item" key={item.name}>
                    <span className="credential-number">{String(index + 1).padStart(2, "0")}</span>
                    <div className="credential-copy"><h3>{item.name}</h3><p>{item.issuer} <span>·</span> {item.kind}</p></div>
                    {item.url ? (
                      <a className="credential-link" href={item.url} target="_blank" rel="noreferrer" aria-label={`View ${item.name} certificate`}><ExternalLink size={16} /></a>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
            <div className="achievement-panel">
              <SectionHeading eyebrow="ACADEMIC ACHIEVEMENTS" title="Recognised for performance." number="06" />
              <div className="achievement-list">
                <article className="achievement-item">
                  <div className="achievement-icon"><Award size={21} strokeWidth={1.5} /></div>
                  <div><span>2025 — 2026</span><h3>3rd Rank in Electrical & Electronics Engineering</h3><p>Merit Scholarship · Certificate of Merit</p></div>
                  <span className="achievement-rank">03</span>
                </article>
                <article className="achievement-item">
                  <div className="achievement-icon"><Award size={21} strokeWidth={1.5} /></div>
                  <div><span>2024 — 2025</span><h3>5th Rank in Electrical & Electronics Engineering</h3><p>Merit Scholarship · Certificate of Merit</p></div>
                  <span className="achievement-rank">05</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section id="research" className="research-section section-pad">
          <div className="page-wrap">
            <SectionHeading eyebrow="RESEARCH & PUBLICATIONS" title="Engineering questions, investigated." description="A research outcome connecting electrical machines, vibration analysis and embedded implementation." number="07" />
            <article className="research-paper">
              <div className="research-paper-left">
                <span className="paper-status"><i /> ACCEPTED</span>
                <span className="paper-date">AUG 2025 — FEB 2026</span>
              </div>
              <div className="research-paper-main">
                <span className="mini-label">CONFERENCE PAPER</span>
                <h3>Non-Intrusive Load Estimation of Synchronous Motor Drives using Vibration Signatures</h3>
                <p className="paper-conference">10th IEEE India International Conference on Power Electronics (IICPE 2026)</p>
                <p className="paper-summary">Developed a vibration-based, non-intrusive load-estimation method using statistical time-domain features from triaxial accelerometer signals. The feature-extraction and classification pipeline was implemented on a TI TMS320F28379D using MATLAB/Simulink, achieving approximately 91% load-classification accuracy through a memory-efficient embedded implementation.</p>
              </div>
              <div className="research-paper-side"><BookOpen size={25} strokeWidth={1.3} /><span>ACCEPTED<br />FOR IICPE 2026</span></div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="page-wrap">
            <div className="contact-heading-row">
              <SectionHeading eyebrow="CONTACT" title="Let's build something that matters." description="For engineering roles, project discussions, collaborations or technical opportunities." number="08" />
              <div className="contact-orbit" aria-hidden="true">✳</div>
            </div>
            <div className="contact-grid">
              <div className="contact-details">
                <a className="contact-primary-link" href={`mailto:${emailAddress}`}><span><Mail size={18} /> EMAIL</span><strong>{emailAddress}</strong><ArrowUpRight size={19} /></a>
                <a className="contact-primary-link" href={linkedinUrl} target="_blank" rel="noreferrer"><span><Linkedin size={18} /> LINKEDIN</span><strong>/in/harshakvp</strong><ArrowUpRight size={19} /></a>
                <a className="contact-primary-link" href={githubUrl} target="_blank" rel="noreferrer"><span><Github size={18} /> GITHUB</span><strong>github.com/harshakvp</strong><ArrowUpRight size={19} /></a>
                <a className="contact-primary-link" href={notionPortfolioUrl} target="_blank" rel="noreferrer"><span><BookOpen size={18} /> NOTION</span><strong>Previous portfolio / notes</strong><ArrowUpRight size={19} /></a>
                <div className="contact-location"><MapPin size={17} /><span>Vellore, Tamil Nadu, India</span></div>
                <div className="contact-resume-actions">
                  <a href="/resume.pdf" target="_blank" rel="noreferrer" className="button button-outline">View resume <ExternalLink size={15} /></a>
                  <a href="/resume.pdf" download="Harshak-VP-Resume.pdf" className="button button-primary">Download resume <Download size={15} /></a>
                </div>
              </div>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-heading"><span className="mini-label">START A CONVERSATION</span><p>This form opens a pre-filled email in your default mail application.</p></div>
                <label htmlFor="contact-name">Your name</label>
                <input id="contact-name" name="name" value={formName} onChange={(event) => setFormName(event.target.value)} placeholder="Name" required />
                <label htmlFor="contact-email">Your email</label>
                <input id="contact-email" type="email" name="email" value={formEmail} onChange={(event) => setFormEmail(event.target.value)} placeholder="name@company.com" required />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" value={formMessage} onChange={(event) => setFormMessage(event.target.value)} placeholder="Tell me a little about the opportunity..." rows={4} required />
                <button className="button button-primary form-submit" type="submit">Prepare email <ArrowUpRight size={15} /></button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-wrap footer-inner">
          <a className="footer-brand" href="#top">HARSHAK <span>V P</span></a>
          <p>Electrical & Electronics Engineering <span>·</span> Vellore, India</p>
          <div className="footer-links"><a href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href={githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href={notionPortfolioUrl} target="_blank" rel="noreferrer">Notion <ArrowUpRight size={13} /></a><a href={`mailto:${emailAddress}`}>Email <ArrowUpRight size={13} /></a></div>
          <span className="footer-copyright">© {new Date().getFullYear()} HARSHAK V P</span>
        </div>
      </footer>

      {showTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp size={18} /></button>}
      {selectedProject && <ProjectDialog project={selectedProject} onClose={closeProject} />}
    </>
  );
}
