import { useRef, useState, type ReactNode } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { Check, Copy, ExternalLink, FileText, Monitor, X } from 'lucide-react';
import {
  projects,
  skillGroups,
  type Project,
  type Screenshot,
} from './projects';
import './App.css';

const EMAIL = 'elad9219@gmail.com';
const RESUME = '/Elad_Tennenboim_Software_Developer.pdf';
const LINKEDIN = 'https://www.linkedin.com/in/elad-tennenboim/';
const GITHUB = 'https://github.com/elad9219';

function External({
  href,
  children,
  className = '',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function ProjectGallery({
  project,
  openImage,
}: {
  project: Project;
  openImage: (image: Screenshot) => void;
}) {
  const [index, setIndex] = useState(0);
  const image = project.screenshots[index];
  if (!image)
    return (
      <div
        className="storage-visual"
        aria-label="TinyURL storage responsibilities"
      >
        <div className="storage-core">
          <span>Spring Boot REST API</span>
          <strong>Shorten · Redirect · Analyze</strong>
        </div>
        <div className="storage-line" aria-hidden="true" />
        <div className="storage-grid">
          <div>
            <strong>Redis</strong>
            <span>Short codes</span>
          </div>
          <div>
            <strong>MongoDB</strong>
            <span>Link metadata</span>
          </div>
          <div>
            <strong>Cassandra</strong>
            <span>Click history</span>
          </div>
        </div>
        <span className="visual-caption">Architecture illustration</span>
      </div>
    );
  return (
    <div className="gallery">
      <button
        className="gallery-image"
        onClick={() => openImage(image)}
        aria-label={`Enlarge ${image.alt}`}
      >
        <img
          src={image.src}
          alt={image.alt}
          loading={project.id === 'travelad' ? 'eager' : 'lazy'}
          decoding="async"
        />
        <span className="image-expand">View full image</span>
      </button>
      <div
        className="gallery-controls"
        aria-label={`${project.title} screenshots`}
      >
        {project.screenshots.map((item, i) => (
          <button
            key={item.src}
            onClick={() => setIndex(i)}
            aria-pressed={index === i}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  featured = false,
  openImage,
}: {
  project: Project;
  featured?: boolean;
  openImage: (image: Screenshot) => void;
}) {
  return (
    <article
      className={`project-card ${featured ? 'featured' : ''}`}
      id={project.id}
    >
      <div className="project-main">
        <ProjectGallery project={project} openImage={openImage} />
        <div className="project-content">
          <p className="eyebrow">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="project-summary">{project.summary}</p>
          <ul className="highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="chips" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          {project.demoNote && <p className="demo-note">{project.demoNote}</p>}
          <div className="project-actions">
            <External href={project.live} className="button button-primary">
              <Monitor size={17} /> Live demo
            </External>
            {project.video && (
              <External
                href={project.video}
                className="button button-secondary"
              >
                Technical walkthrough
              </External>
            )}
            <External href={project.backend}>Backend</External>
            <External href={project.frontend}>Frontend</External>
            <External href={project.docs}>API docs</External>
          </div>
        </div>
      </div>
      <details className="architecture">
        <summary>
          Architecture & engineering decisions{' '}
          <span aria-hidden="true" className="summary-indicator" />
        </summary>
        <div className="architecture-grid">
          {project.architecture.map((step) => (
            <div key={step.label}>
              <h4>{step.label}</h4>
              <p>{step.detail}</p>
            </div>
          ))}
        </div>
      </details>
    </article>
  );
}

export default function App() {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );
  const [preview, setPreview] = useState<Screenshot | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openImage = (image: Screenshot) => {
    setPreview(image);
    if (!dialogRef.current?.open) dialogRef.current?.showModal();
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">
              ET
            </span>
            <span>Elad Tennenboim</span>
          </a>
          <div className="nav-links">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <External href={RESUME} className="nav-resume">
              Resume
            </External>
          </div>
        </nav>
      </header>
      <main id="main" className="page-shell">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Software developer · Backend & full-stack</p>
            <h1 id="hero-title">
              Elad <span>Tennenboim.</span>
            </h1>
            <p className="hero-lead">
              Building complete applications with a backend-first mindset.
            </p>
            <p className="hero-description">
              Independent software projects spanning Java and Spring Boot APIs,
              React and TypeScript interfaces, distributed data systems,
              automated testing, and deployment.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my projects
              </a>
              <External href={RESUME} className="button button-secondary">
                <FileText size={18} /> View resume
              </External>
            </div>
            <div className="social-links">
              <External href={GITHUB}>
                GitHub <ExternalLink size={14} />
              </External>
              <External href={LINKEDIN}>
                LinkedIn <ExternalLink size={14} />
              </External>
              <a href={`mailto:${EMAIL}`}>Email me</a>
            </div>
          </div>
          <aside className="hero-panel" aria-label="Engineering focus">
            <p className="eyebrow">Engineering focus</p>
            <div className="focus-row">
              <div>
                <strong>Backend systems</strong>
                <p>Java 21 · Spring Boot 4 · REST APIs</p>
              </div>
            </div>
            <div className="focus-row">
              <div>
                <strong>Data & integration</strong>
                <p>SQL / NoSQL · Kafka · Redis · External APIs</p>
              </div>
            </div>
            <div className="focus-row">
              <div>
                <strong>End-to-end delivery</strong>
                <p>React · TypeScript · Testing · CI · Docker</p>
              </div>
            </div>
            <div className="panel-footer">
              <strong>5</strong>
              <span>
                Independent full-stack projects
                <br />
                with public demos and source code
              </span>
            </div>
          </aside>
        </section>
        <section
          id="projects"
          className="section"
          aria-labelledby="projects-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2 id="projects-title">Technical portfolio</h2>
            </div>
            <p>
              Explore working demos, source code and the engineering behind each
              project.
            </p>
          </div>
          <ProjectCard project={projects[0]} featured openImage={openImage} />
          <div className="project-grid">
            {projects.slice(1).map((project) => (
              <ProjectCard
                project={project}
                key={project.id}
                openImage={openImage}
              />
            ))}
          </div>
          <p className="hosting-note">
            These are portfolio demonstrations. Hosted backends may take a
            moment to wake up after inactivity.
          </p>
        </section>
        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Technical toolkit</p>
              <h2 id="skills-title">Skills & practices</h2>
            </div>
            <p>
              Technologies used in my independent projects, from implementation
              to deployment.
            </p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title} className="skill-card">
                <h3>{group.title}</h3>
                <div className="chips">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="supporting-skills">
            Additional familiarity: Postman, basic Python and AWS; AI-assisted
            development with ChatGPT, Gemini and Cursor.
          </p>
        </section>
        <section
          id="about"
          className="section about"
          aria-labelledby="about-title"
        >
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">From implementation to a usable product.</h2>
            <p>
              I focus on backend and full-stack development, with hands-on
              experience designing APIs, working with data stores, integrating
              external services and building responsive interfaces. My
              independent projects emphasize validation, testing,
              maintainability and deployment.
            </p>
            <p>
              I am looking for a backend or full-stack development role, where I
              can contribute, learn from an engineering team and keep building
              reliable software.
            </p>
          </div>
          <div className="education">
            <h3>Training & education</h3>
            <article>
              <time>2024–2025</time>
              <strong>Backend Development — Java & Spring Boot</strong>
              <span>CodingBC</span>
            </article>
            <article>
              <time>2021–2022</time>
              <strong>Full Stack Development — Java</strong>
              <span>John Bryce · approximately 650 hours</span>
            </article>
          </div>
        </section>
        <section className="contact-section" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Let's talk about software.</h2>
            <a href={`mailto:${EMAIL}`} className="contact-email">
              {EMAIL}
            </a>
          </div>
          <div className="contact-actions">
            <a href={`mailto:${EMAIL}`} className="button button-primary">
              Email me
            </a>
            <button onClick={copyEmail} className="button button-secondary">
              {copyState === 'copied' ? (
                <Check size={17} />
              ) : (
                <Copy size={17} />
              )}{' '}
              {copyState === 'copied' ? 'Email copied' : 'Copy email'}
            </button>
            <External href={LINKEDIN} className="button button-secondary">
              LinkedIn
            </External>
            <External href={RESUME} className="button button-secondary">
              Resume
            </External>
            <span className="copy-status" role="status">
              {copyState === 'failed'
                ? 'Copy unavailable — select the email address or use Email me.'
                : copyState === 'copied'
                  ? 'Email copied to clipboard.'
                  : ''}
            </span>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Elad Tennenboim</span>
        <a href="#top">Back to top</a>
      </footer>
      <dialog
        ref={dialogRef}
        className="image-dialog"
        aria-label={preview?.alt ?? 'Screenshot preview'}
        onClose={() => setPreview(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="dialog-header">
          <strong>{preview?.label}</strong>
          <button
            className="button button-secondary"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close screenshot"
          >
            <X size={20} /> Close
          </button>
        </div>
        {preview && <img src={preview.src} alt={preview.alt} />}
      </dialog>
      <Analytics />
    </>
  );
}
