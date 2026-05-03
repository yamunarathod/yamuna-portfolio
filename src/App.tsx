import { useEffect, useState } from 'react';
import { Github, MapPin, Phone, ExternalLink, ChevronDown } from 'lucide-react';

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.scroll-reveal');
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useParallax() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return offset;
}

const skills: Record<string, string[]> = {
  'Languages': ['Python', 'JavaScript', 'Node.js', 'SQL', 'Golang'],
  'AI & Systems': ['LLMs', 'Autonomous Agents', 'RAG Pipelines', 'Semantic Search', 'Qdrant', 'ComfyUI'],
  'Backend & DevOps': ['Docker', 'RESTful APIs', 'System Architecture', 'Server Management', 'DNS Config', 'CI/CD'],
  'Databases': ['PostgreSQL', 'MongoDB', 'Supabase'],
  'Core Fundamentals': ['Data Structures', 'Algorithms', 'OOP', 'System Design'],
};

const projects = [
  {
    title: 'Autonomous Web Search & Synthesis Agent',
    stack: 'Python · LLMs',
    description: 'Engineered an autonomous AI agent to process natural language queries, execute targeted web searches, and synthesize accurate answers.',
    bullets: [
      'Integrated a RAG pipeline using semantic search and Qdrant vector database.',
      'Designed automatic source citation for traceability and factual accuracy.',
    ],
    tag: 'AI Agent',
  },
  {
    title: 'Geospatial AI Assistant & Mapper',
    stack: 'Node.js · Maps API',
    description: 'Developed an intelligent location-based agent for discovering global points of interest via natural language.',
    bullets: [
      'Integrated geospatial APIs and dynamic radius filtering (e.g., 2km).',
      'Built custom UI overlays eliminating manual geographical search.',
    ],
    tag: 'Full Stack',
  },
  {
    title: 'AI Academic & Literature Retrieval System',
    stack: 'Full-Stack · Optimization',
    description: 'Built a comprehensive academic search engine aggregating global research papers with embedded in-browser document viewer.',
    bullets: [
      'Integrated embedded in-browser document viewer.',
      'Reduced redundant backend reads via browser caching and local state management.',
    ],
    tag: 'AI System',
  },
];

const experience = [
  {
    company: 'Craftech360',
    location: 'Bengaluru, India',
    roles: [
      {
        title: 'Sr Full Stack Developer (Team Lead)',
        period: 'Mar 2025 – Present',
        bullets: [
          'Led high-quality web app delivery and mentored junior developers.',
          'Managed server setup and DNS configurations for high availability.',
          'Oversaw code reviews, hiring, and engineering best practices.',
        ],
      },
      {
        title: 'Jr Full Stack Developer',
        period: 'Jun 2023 – Mar 2025',
        bullets: [
          'Reduced response time by 25% and server load by 30%.',
          'Implemented Docker-based containerization for consistent environments.',
          'Collaborated with QA to refine API functionality.',
        ],
      },
    ],
  },
  {
    company: 'BHT Technologies',
    location: 'Bengaluru, India',
    roles: [
      {
        title: 'Intern Software Developer',
        period: 'Aug 2022 – Jan 2023',
        bullets: [
          'Contributed to frontend/backend features in Agile environment.',
          'Assisted in performance improvements and bug fixes.',
        ],
      },
    ],
  },
];

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
        <span className="text-[#00ff88] font-mono text-sm tracking-widest uppercase font-bold">YR</span>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-xs tracking-widest uppercase text-white/50 hover:text-[#00ff88] transition-colors duration-300 font-mono"
            >
              {link}
            </a>
          ))}
        </div>
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a]/98 border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
              className="text-xs tracking-widest uppercase text-white/50 hover:text-[#00ff88] transition-colors duration-300 font-mono"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const parallax = useParallax();

  return (
    <section id="about" className="relative min-h-screen flex flex-col justify-end overflow-hidden bg-[#0a0a0a]">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ transform: `translateY(${parallax * 0.3}px)` }}
      >
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full bg-[#00ff88]/5 blur-[120px]" />
        <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] rounded-full bg-[#00ff88]/3 blur-[100px]" />
      </div>

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          transform: `translateY(${parallax * 0.12}px)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pb-20 pt-32 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-end">
          <div>
            <div className="hero-tag mb-6">
              <span className="text-xs font-mono text-[#00ff88] tracking-widest uppercase border border-[#00ff88]/30 px-3 py-1.5 rounded-full inline-block">
                Available for Work
              </span>
            </div>
            <div className="hero-subtitle mb-3">
              <p className="text-white/50 text-sm font-mono tracking-widest uppercase">
                Hey, I'm a Sr. Software Engineer
              </p>
            </div>
            <h1 className="hero-name">
              <span className="block text-[clamp(3.5rem,10vw,7.5rem)] font-black leading-none tracking-tighter text-[#00ff88]">
                YAMUNA
              </span>
              <span className="block text-[clamp(3.5rem,10vw,7.5rem)] font-black leading-none tracking-tighter text-white">
                RATHOD
              </span>
            </h1>
            <div className="hero-info mt-8 flex flex-col gap-2">
              {[
                { Icon: MapPin, text: 'Bengaluru, India' },
                { Icon: Phone, text: '+91-8197142794' },
                { Icon: Github, text: 'cft-yamuna' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-2 text-white/40 text-xs font-mono">
                  <Icon size={12} className="text-[#00ff88]" />
                  {text}
                </div>
              ))}
            </div>
            <div className="hero-cta mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 bg-[#00ff88] text-black text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#00cc6e] transition-colors duration-300"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-6 py-3 border border-white/20 text-white/70 text-xs font-mono tracking-widest uppercase hover:border-[#00ff88]/50 hover:text-[#00ff88] transition-all duration-300"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="hero-right lg:text-right">
            <p className="text-white/40 text-sm leading-relaxed max-w-sm lg:ml-auto mb-8">
              Results-oriented Senior Developer and Team Lead with 2+ years of experience building scalable web applications and intelligent AI-driven solutions. Proven track record in reducing server load by 30%, architecting complex systems, and leading high-performing engineering teams.
            </p>
            <div className="flex lg:justify-end gap-6 text-xs font-mono text-white/30 tracking-widest">
              {['/ GitHub', '/ LinkedIn', '/ Docker'].map((item) => (
                <span key={item} className="hover:text-[#00ff88] transition-colors cursor-pointer">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex items-center justify-between border-t border-white/5 pt-6">
          <span className="text-white/20 text-xs font-mono">©2025</span>
          <div className="flex items-center gap-2 text-white/20 text-xs font-mono scroll-bounce">
            <span className="tracking-widest">SCROLL</span>
            <ChevronDown size={12} />
          </div>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1 h-1 rounded-full bg-[#00ff88]/40" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsBar() {
  return (
    <section className="bg-[#0d0d0d] border-y border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '2+', label: 'Years Experience' },
            { value: '30%', label: 'Server Load Reduced' },
            { value: '3+', label: 'AI Agents Built' },
            { value: '25%', label: 'Response Time Improved' },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="scroll-reveal text-center"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-3xl font-black text-[#00ff88] mb-1">{stat.value}</div>
              <div className="text-xs font-mono text-white/30 tracking-widest uppercase">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="scroll-reveal mb-16">
          <span className="text-[#00ff88] text-xs font-mono tracking-widest uppercase">02 — Skills</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 leading-tight">
            Technical<br />
            <span className="text-white/20">Expertise</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {Object.entries(skills).map(([category, items], i) => (
            <div
              key={category}
              className="scroll-reveal bg-[#0a0a0a] p-8 hover:bg-[#0f0f0f] transition-colors duration-300 group"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="text-[#00ff88] text-xs font-mono tracking-widest uppercase mb-4">{category}</div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono text-white/50 border border-white/10 px-2 py-1 hover:border-[#00ff88]/40 hover:text-white/80 transition-all duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-28 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="scroll-reveal mb-16">
          <span className="text-[#00ff88] text-xs font-mono tracking-widest uppercase">03 — Projects</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 leading-tight">
            Key<br />
            <span className="text-white/20">Projects</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-px bg-white/5">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="scroll-reveal bg-[#0d0d0d] p-8 flex flex-col hover:bg-[#111] transition-colors duration-300 group cursor-pointer"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="flex items-start justify-between mb-6">
                <span className="text-[#00ff88] text-[10px] font-mono tracking-widest uppercase border border-[#00ff88]/20 px-2 py-0.5">
                  {project.tag}
                </span>
                <ExternalLink size={14} className="text-white/20 group-hover:text-[#00ff88] transition-colors duration-300" />
              </div>
              <h3 className="text-white font-bold text-lg leading-snug mb-2 group-hover:text-[#00ff88] transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-[#00ff88]/50 text-xs font-mono mb-4">{project.stack}</p>
              <p className="text-white/40 text-sm leading-relaxed mb-6 flex-1">{project.description}</p>
              <ul className="space-y-2">
                {project.bullets.map((b, j) => (
                  <li key={j} className="flex items-start gap-2 text-white/30 text-xs leading-relaxed">
                    <span className="text-[#00ff88] mt-0.5 shrink-0">—</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-28 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="scroll-reveal mb-16">
          <span className="text-[#00ff88] text-xs font-mono tracking-widest uppercase">04 — Experience</span>
          <h2 className="text-4xl lg:text-5xl font-black text-white mt-3 leading-tight">
            Professional<br />
            <span className="text-white/20">Experience</span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/5 hidden lg:block" />

          <div className="space-y-16">
            {experience.map((exp, i) => (
              <div
                key={exp.company}
                className="scroll-reveal lg:pl-12 relative"
                style={{ transitionDelay: `${i * 0.2}s` }}
              >
                <div className="hidden lg:block absolute left-0 top-2 w-2 h-2 rounded-full bg-[#00ff88] -translate-x-[3.5px]" />
                <div className="mb-6">
                  <h3 className="text-white font-black text-2xl">{exp.company}</h3>
                  <p className="text-white/30 text-xs font-mono tracking-widest uppercase mt-1">{exp.location}</p>
                </div>
                <div className="space-y-8">
                  {exp.roles.map((role, j) => (
                    <div key={j} className="scroll-reveal border-l border-white/5 pl-6" style={{ transitionDelay: `${(i * 2 + j) * 0.1}s` }}>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 gap-1">
                        <h4 className="text-white/80 font-semibold">{role.title}</h4>
                        <span className="text-[#00ff88] text-xs font-mono">{role.period}</span>
                      </div>
                      <ul className="space-y-2">
                        {role.bullets.map((b, k) => (
                          <li key={k} className="flex items-start gap-2 text-white/40 text-sm leading-relaxed">
                            <span className="text-[#00ff88]/60 mt-1 shrink-0 text-xs">▹</span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="scroll-reveal mt-20 border-t border-white/5 pt-16">
          <span className="text-[#00ff88] text-xs font-mono tracking-widest uppercase">Education</span>
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-white font-black text-xl">Bachelor of Computer Science and Engineering</h3>
              <p className="text-white/40 text-sm mt-1">Bangalore Institute of Technology</p>
            </div>
            <span className="text-[#00ff88] text-xs font-mono mt-2 sm:mt-0">2019 – 2023</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-28 bg-[#0d0d0d]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="scroll-reveal max-w-2xl">
          <span className="text-[#00ff88] text-xs font-mono tracking-widest uppercase">05 — Contact</span>
          <h2 className="text-4xl lg:text-6xl font-black text-white mt-3 leading-tight">
            Let's Build<br />
            <span className="text-[#00ff88]">Something.</span>
          </h2>
          <p className="text-white/40 text-sm leading-relaxed mt-6 mb-10">
            Open to full-time roles, freelance projects, and exciting collaborations in AI, backend systems, and full-stack development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:+918197142794"
              className="scroll-reveal flex items-center gap-3 px-6 py-4 bg-[#00ff88] text-black text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#00cc6e] transition-colors duration-300"
            >
              <Phone size={14} />
              +91-8197142794
            </a>
            <a
              href="https://github.com/cft-yamuna"
              target="_blank"
              rel="noopener noreferrer"
              className="scroll-reveal flex items-center gap-3 px-6 py-4 border border-white/20 text-white/70 text-xs font-mono tracking-widest uppercase hover:border-[#00ff88]/50 hover:text-[#00ff88] transition-all duration-300"
            >
              <Github size={14} />
              cft-yamuna
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-white/20 text-xs font-mono">©2025 Yamuna Rathod</span>
        <span className="text-white/20 text-xs font-mono">Sr Software Engineer & Team Lead · AI & Backend Systems</span>
      </div>
    </footer>
  );
}

export default function App() {
  useScrollAnimation();

  return (
    <div className="bg-[#0a0a0a] text-white overflow-x-hidden">
      <NavBar />
      <HeroSection />
      <StatsBar />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
