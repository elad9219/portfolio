import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Monitor,
  Video,
  X,
} from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

interface Project {
  title: string;
  subtitle: string;
  achievement: string;
  tech: string[];
  imagePath: string;
  links: {
    githubBackend: string;
    githubFrontend?: string;
    live: string;
    swagger: string;
    videoDemo?: string;
  };
  architecture: {
    description: string;
    flow: string[];
  };
}

const PROJECTS: Project[] = [
  {
    title: 'Travelad',
    subtitle: 'Comprehensive Travel Planning Platform',
    achievement:
      'Built and deployed a full-stack travel platform combining flights, hotels, maps, weather, and attractions in a unified dashboard, with multi-layer Redis/PostgreSQL caching and resilient fallback handling.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Vercel',
      'Geoapify API',
      'Wikipedia API',
    ],
    imagePath: '/screenshots/travelad.png',
    links: {
      githubBackend: 'https://github.com/elad9219/travelad-backend',
      githubFrontend: 'https://github.com/elad9219/travelad-frontend',
      live: 'https://travelad.vercel.app/',
      swagger: 'https://traveladd.runmydocker-app.com/swagger-ui.html',
      videoDemo: 'https://www.youtube.com/watch?v=bHFkiX9EYZc',
    },
    architecture: {
      description:
        'Full-stack travel data flow with validation, caching, external API aggregation, persistent storage, and frontend fallbacks.',
      flow: [
        'The React frontend sends city and advanced-search requests to Spring Boot REST endpoints.',
        'The backend validates the input and resolves the city and IATA-related data required by the relevant services.',
        'Redis and persistent cache layers reuse available data to reduce repeated external API requests.',
        'When fresh or missing data is required, backend services query external providers such as Google Places, Geoapify, WeatherAPI, and Wikipedia.',
        'Attraction data is filtered and enriched before the response is returned to the frontend.',
        'PostgreSQL stores persistent entities and cache state, while frontend fallbacks handle incomplete third-party responses gracefully.',
      ],
    },
  },
  {
    title: 'Web Search Engine',
    subtitle: 'Distributed Web Crawler & Search Engine',
    achievement:
      'Built a distributed web crawler and search engine using Kafka for crawl processing, Redis for real-time status tracking, and Elasticsearch for content indexing and retrieval.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Kafka',
      'Elasticsearch',
      'Redis',
      'Docker',
    ],
    imagePath: '/screenshots/searchengine.png',
    links: {
      githubBackend: 'https://github.com/elad9219/searchengine',
      githubFrontend: 'https://github.com/elad9219/searchengine-frontend',
      live: 'https://esearchengine.vercel.app/',
      swagger: 'https://search.runmydocker-app.com/swagger-ui.html',
    },
    architecture: {
      description:
        'Asynchronous crawl, indexing, status, and search flow built around Kafka, Redis, and Elasticsearch.',
      flow: [
        'The React frontend submits a URL and crawl parameters to the Spring Boot API.',
        'The crawler discovers pages according to the requested boundaries, including distance, maximum pages, and timeout.',
        'Kafka supports asynchronous crawl-processing work between backend stages.',
        'Redis stores crawl status so progress can be exposed to the frontend while processing continues.',
        'Elasticsearch indexes crawled page content and serves keyword-based search results.',
      ],
    },
  },
  {
    title: 'Coupons Management System',
    subtitle: 'Role-Based E-Commerce Platform',
    achievement:
      'Built a role-based coupon marketplace with JWT authentication, real-time stock validation, and scheduled expiration cleanup.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'PostgreSQL',
      'Spring Security',
      'JWT',
      'Material UI',
    ],
    imagePath: '/screenshots/coupons.png',
    links: {
      githubBackend: 'https://github.com/elad9219/coupons-system-backend',
      githubFrontend: 'https://github.com/elad9219/coupons-system-react',
      live: 'https://coupons-gamma.vercel.app/',
      swagger: 'https://coupons.runmydocker-app.com/swagger-ui.html',
    },
    architecture: {
      description:
        'Role-based application flow combining a React client, JWT authentication, Spring Security, business-rule validation, and PostgreSQL persistence.',
      flow: [
        'The React application sends API requests and stores client-side application state with Redux Toolkit.',
        'Spring Security validates JWT-based authentication and applies role-specific access rules.',
        'The service layer enforces administrator, company, and customer business rules.',
        'Coupon purchases validate stock and expiration before completing the transaction.',
        'Spring Data JPA persists application data in PostgreSQL.',
        'A scheduled background job checks for expired coupons and updates the system automatically.',
      ],
    },
  },
  {
    title: 'TinyURL',
    subtitle: 'URL Shortening & Click Analytics Service',
    achievement:
      'Built a URL-shortening and click-analytics service using Redis for fast URL resolution, MongoDB for metadata, and Cassandra for click history.',
    tech: [
      'Java',
      'Spring Boot',
      'React',
      'TypeScript',
      'MongoDB',
      'Redis',
      'Cassandra',
      'Docker',
    ],
    imagePath: '/screenshots/tinyurl.png',
    links: {
      githubBackend: 'https://github.com/elad9219/tinyurl',
      githubFrontend: 'https://github.com/elad9219/tinyurl-frontend',
      live: 'https://etinyurl.vercel.app/',
      swagger: 'https://surl.runmydocker-app.com/swagger-ui.html',
    },
    architecture: {
      description:
        'Storage responsibilities are split between Redis, MongoDB, and Cassandra for redirects, metadata, and click analytics.',
      flow: [
        'The frontend sends user and URL-management requests to the Spring Boot backend.',
        'MongoDB stores user data and short-URL metadata.',
        'Redis stores short-code-to-destination mappings for fast URL resolution.',
        'Opening a shortened URL resolves the destination and redirects the visitor to the original URL.',
        'Cassandra stores click-history records used by the analytics views.',
      ],
    },
  },
  {
    title: 'NLP Chatbot',
    subtitle: 'Dialogflow Conversational Agent',
    achievement:
      'Integrated Dialogflow NLP with Spring webhooks and external APIs to manage intent-based conversation flows.',
    tech: [
      'Java',
      'Spring',
      'React',
      'Dialogflow',
      'Webhooks',
      'REST APIs',
      'Docker',
    ],
    imagePath: '/screenshots/chatbot.png',
    links: {
      githubBackend: 'https://github.com/elad9219/chatbot',
      githubFrontend: 'https://github.com/elad9219/chatbot-frontend',
      live: 'https://eaichat.vercel.app/',
      swagger: 'https://aichat.runmydocker-app.com/swagger-ui.html',
    },
    architecture: {
      description:
        'Intent-based conversational flow connecting the React interface, Dialogflow NLP, backend webhook logic, and external APIs.',
      flow: [
        'The user enters a message through the React chat interface.',
        'Dialogflow processes the message to identify supported intents and relevant entities.',
        'Intent-specific backend logic determines whether the request can be answered directly or requires external data.',
        'Webhook integrations call the relevant external API for supported flows such as jokes or city information.',
        'The processed response is returned to the frontend and displayed in the conversation.',
      ],
    },
  },
];

const SKILLS = {
  backend: ['Java', 'Spring Boot', 'Spring Data JPA', 'REST APIs', 'Python (Basic)'],
  frontend: [
    'React',
    'TypeScript',
    'JavaScript (ES6+)',
    'Redux Toolkit',
    'HTML5',
    'CSS3',
    'Material UI',
  ],
  data: [
    'PostgreSQL',
    'MySQL',
    'MongoDB',
    'Redis',
    'Cassandra',
    'Elasticsearch',
    'Kafka',
  ],
  tools: [
    'Git',
    'Docker',
    'Maven',
    'Swagger',
    'Postman',
    'Vercel',
    'AWS (Basic)',
    'ChatGPT',
    'Gemini',
    'Cursor',
  ],
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('elad9219@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy email', err);
    }
  };

  const sectionVariant: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white font-sans selection:bg-[#0071e3] selection:text-white scroll-smooth">

      <nav className="sticky top-0 z-40 backdrop-blur-md bg-[#0a0a0c]/70 border-b border-white/10 px-6 py-4">
        <div className="max-w-5xl mx-auto flex justify-between items-center">
          <span className="text-xl font-semibold tracking-tight cursor-default">
            Elad Tennenboim
          </span>

          <div className="flex gap-6 text-sm text-neutral-400">
            <a
              href="#about"
              className="hover:text-white transition-colors duration-200"
            >
              About
            </a>

            <a
              href="#projects"
              className="hover:text-white transition-colors duration-200"
            >
              Projects
            </a>

            <a
              href="#skills"
              className="hover:text-white transition-colors duration-200"
            >
              Skills
            </a>
          </div>
        </div>
      </nav>

      <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-[#0071e3] font-semibold tracking-wide text-lg mb-3"
        >
          Software Developer
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent"
        >
          Building backend & full-stack applications that solve real problems.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed"
        >
          Hands-on experience with Java, Spring Boot, React, TypeScript, REST APIs,
          SQL/NoSQL databases, caching, messaging, Docker, and external integrations.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <button
            onClick={handleCopyEmail}
            className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-white/90 transition-all duration-200 shadow-lg min-w-[160px] justify-center"
          >
            {copied ? (
              <>
                <Check size={18} className="text-emerald-600" />
                Email Copied!
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy Email
              </>
            )}
          </button>

          <a
            href="/Elad_Tennenboim_Software_Developer.pdf"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#1c1c1e] border border-white/10 px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-all duration-200"
          >
            <FileText size={18} />
            View Resume
          </a>

          <a
            href="https://www.linkedin.com/in/elad-tennenboim/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#1c1c1e] border border-white/10 px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-all duration-200"
          >
            <ExternalLink size={18} />
            View LinkedIn
          </a>

          <a
            href="https://github.com/elad9219"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-[#1c1c1e] border border-white/10 px-6 py-3 rounded-full font-medium hover:bg-white/5 transition-all duration-200"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>

            View GitHub
          </a>
        </motion.div>
      </section>

      <section
        id="about"
        className="py-32 px-6 border-t border-white/5 bg-[#050507]"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariant}
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">
              Professional Summary
            </h2>

            <p className="text-lg text-neutral-400 leading-relaxed mb-6">
              Software Developer with hands-on experience building and deploying
              full-stack applications using Java, Spring Boot, React, and TypeScript.
              My projects cover REST APIs, relational and NoSQL databases, caching,
              messaging, authentication, external API integrations, and containerized
              deployment.
            </p>

            <p className="text-lg text-neutral-400 leading-relaxed">
              I enjoy learning new technologies and applying them in complete,
              working systems—from backend design and data flows to frontend
              interfaces and deployment.
            </p>
          </motion.div>
        </div>
      </section>

      <section id="projects" className="py-32 px-6 max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={sectionVariant}
          className="mb-16 text-center md:text-left"
        >
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Technical Portfolio
          </h2>

          <p className="text-neutral-400 text-lg">
            Five full-stack projects covering APIs, data systems, messaging,
            authentication, caching, and deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={sectionVariant}
              whileHover={{
                y: -6,
                transition: { duration: 0.2, ease: 'easeInOut' },
              }}
              className="bg-[#1c1c1e] border border-white/10 rounded-3xl overflow-hidden hover:border-white/20 transition-all duration-300 flex flex-col justify-between shadow-xl"
            >
              <div className="h-56 w-full relative bg-gradient-to-r from-neutral-900 via-zinc-800 to-neutral-900 border-b border-white/5 flex items-center justify-center overflow-hidden">
                <img
                  src={project.imagePath}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-35 absolute inset-0"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1c1e] via-black/40 to-black/20" />

                <div className="relative z-10 flex flex-col items-center gap-2 text-center p-4">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10 shadow-md">
                    Project Preview
                  </span>

                  <p className="text-2xl font-bold tracking-tight text-white drop-shadow-md">
                    {project.title}
                  </p>
                </div>
              </div>

              <div className="p-8 md:p-10 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>

                      <p className="text-neutral-400 text-sm mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="px-4 py-1.5 text-xs font-medium bg-[#0071e3] text-white rounded-full hover:bg-[#0071e3]/90 transition-all duration-200 flex items-center gap-1"
                      >
                        <Cpu size={12} />
                        View Architecture
                      </button>
                    </div>
                  </div>

                  <p className="text-base md:text-lg text-white/80 leading-relaxed mb-8 mt-4 border-l-2 border-[#0071e3] pl-4">
                    {project.achievement}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="text-xs font-mono bg-white/5 text-neutral-400 px-3 py-1.5 rounded-md border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-6 border-t border-white/5 pt-6 text-sm">
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-[#0071e3] hover:underline font-medium"
                    >
                      <Monitor size={14} />
                      Live Project
                    </a>

                    {project.links.videoDemo && (
                      <a
                        href={project.links.videoDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-amber-400 hover:underline font-medium"
                      >
                        <Video size={14} />
                        Technical Video Demo
                      </a>
                    )}

                    <a
                      href={project.links.swagger}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                      Swagger Docs
                    </a>

                    <a
                      href={project.links.githubBackend}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors duration-200"
                    >
                      Backend Code
                    </a>

                    {project.links.githubFrontend && (
                      <a
                        href={project.links.githubFrontend}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors duration-200"
                      >
                        Frontend Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section
        id="skills"
        className="py-32 px-6 border-t border-white/5 bg-[#050507]"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariant}
            className="mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Technical Skills
            </h2>

            <p className="text-neutral-400 text-lg">
              Technologies I use across backend, frontend, data, infrastructure,
              and development workflows.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-[#0071e3]">
                <Cpu size={20} />
                <h3 className="font-semibold text-lg">Backend</h3>
              </div>

              <ul className="space-y-2 text-neutral-400 text-sm">
                {SKILLS.backend.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0071e3] rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-[#0071e3]">
                <Code2 size={20} />
                <h3 className="font-semibold text-lg">Frontend</h3>
              </div>

              <ul className="space-y-2 text-neutral-400 text-sm">
                {SKILLS.frontend.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0071e3] rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-[#0071e3]">
                <Layers size={20} />
                <h3 className="font-semibold text-lg">
                  Data & Messaging
                </h3>
              </div>

              <ul className="space-y-2 text-neutral-400 text-sm">
                {SKILLS.data.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0071e3] rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <div className="flex items-center gap-3 mb-4 text-[#0071e3]">
                <ExternalLink size={20} />
                <h3 className="font-semibold text-lg">
                  Tools, Cloud & AI
                </h3>
              </div>

              <ul className="space-y-2 text-neutral-400 text-sm">
                {SKILLS.tools.map((skill, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#0071e3] rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariant}
            className="mb-12 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4 text-[#0071e3]">
              <GraduationCap size={24} />

              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">
                Training & Education
              </h2>
            </div>

            <p className="text-neutral-400 text-lg">
              Structured training supporting my hands-on project experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <p className="text-[#0071e3] text-sm font-medium mb-2">
                2024–2025
              </p>

              <h3 className="text-xl font-semibold text-white">
                Backend Development — Java & Spring Boot
              </h3>

              <p className="text-neutral-400 mt-2">
                CodingBC
              </p>
            </div>

            <div className="p-7 bg-[#1c1c1e] border border-white/10 rounded-2xl">
              <p className="text-[#0071e3] text-sm font-medium mb-2">
                2021–2022
              </p>

              <h3 className="text-xl font-semibold text-white">
                Full Stack Development — Java
              </h3>

              <p className="text-neutral-400 mt-2">
                John Bryce · ~650 hours
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 text-center text-xs text-neutral-500 border-t border-white/5">
        <p>
          © {new Date().getFullYear()} Elad Tennenboim. All rights reserved.
        </p>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-2xl bg-[#1c1c1e] border border-white/10 rounded-3xl p-6 md:p-10 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close architecture details"
                className="absolute top-6 right-6 p-2 bg-white/5 border border-white/10 rounded-full text-neutral-400 hover:text-white transition-colors duration-150"
              >
                <X size={16} />
              </button>

              <span className="text-xs font-mono uppercase tracking-widest text-[#0071e3]">
                Architecture Overview
              </span>

              <h3 className="text-3xl font-bold tracking-tight mt-1 text-white">
                {selectedProject.title} Flow
              </h3>

              <p className="text-neutral-400 text-sm mt-3 leading-relaxed border-b border-white/5 pb-6">
                {selectedProject.architecture.description}
              </p>

              <div className="mt-8 space-y-6">
                {selectedProject.architecture.flow.map((step, stepIndex) => (
                  <div
                    key={stepIndex}
                    className="flex gap-4 items-start relative group"
                  >
                    <div className="flex flex-col items-center pt-1">
                      <div className="w-6 h-6 bg-[#0071e3]/10 border border-[#0071e3] text-[#0071e3] rounded-full flex items-center justify-center text-xs font-mono z-10">
                        {stepIndex + 1}
                      </div>

                      {stepIndex !==
                        selectedProject.architecture.flow.length - 1 && (
                        <div className="w-[1px] h-16 bg-white/10 absolute top-7 left-[11px]" />
                      )}
                    </div>

                    <div className="bg-white/5 border border-white/5 rounded-xl p-4 flex-1 hover:bg-white/[0.07] transition-all duration-150">
                      <p className="text-sm md:text-base text-white/90 leading-relaxed font-mono">
                        {step}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <Analytics />
    </div>
  );
}