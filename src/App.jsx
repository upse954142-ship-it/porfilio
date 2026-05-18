import { useState, useEffect, useRef } from 'react';
import ParticleCanvas from './components/ParticleCanvas';
import './App.css';

// Stunning Abstract Dynamic SVGs to act as high-fidelity visual cards
const ProjectSVG = ({ type }) => {
  if (type === 'dashboard') {
    return (
      <svg viewBox="0 0 400 220" width="100%" height="100%" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #0f0b29 100%)' }}>
        <defs>
          <linearGradient id="cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="purple-glow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d946ef" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect x="20" y="20" width="360" height="180" rx="10" fill="#0f0c22" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="2" />
        <line x1="20" y1="55" x2="380" y2="55" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" />
        {/* Top bar controls */}
        <circle cx="45" cy="38" r="5" fill="#ef4444" />
        <circle cx="60" cy="38" r="5" fill="#f59e0b" />
        <circle cx="75" cy="38" r="5" fill="#10b981" />
        <rect x="110" y="32" width="160" height="12" rx="6" fill="rgba(255, 255, 255, 0.05)" />
        {/* Graph visuals */}
        <path d="M 40 160 Q 90 80, 140 120 T 240 70 T 340 110 L 360 110" fill="none" stroke="url(#cyan-glow)" strokeWidth="4" strokeLinecap="round" />
        <path d="M 40 170 Q 100 130, 160 150 T 280 90 T 360 130" fill="none" stroke="url(#purple-glow)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="240" cy="70" r="6" fill="#06b6d4" />
        <circle cx="280" cy="90" r="5" fill="#d946ef" />
        {/* Mini stats cards */}
        <rect x="40" y="70" width="70" height="40" rx="6" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.05)" />
        <rect x="48" y="78" width="30" height="6" rx="3" fill="#a855f7" />
        <rect x="48" y="90" width="45" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
        
        <rect x="120" y="70" width="70" height="40" rx="6" fill="rgba(255, 255, 255, 0.03)" stroke="rgba(255, 255, 255, 0.05)" />
        <rect x="128" y="78" width="30" height="6" rx="3" fill="#06b6d4" />
        <rect x="128" y="90" width="45" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
      </svg>
    );
  } else if (type === 'design') {
    return (
      <svg viewBox="0 0 400 220" width="100%" height="100%" style={{ background: 'linear-gradient(135deg, #311042 0%, #0f061b 100%)' }}>
        <defs>
          <radialGradient id="sphere-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ec4899" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* 3D abstract shapes */}
        <circle cx="200" cy="110" r="70" fill="url(#sphere-glow)" />
        {/* Floating cards representing UI designs */}
        <g transform="rotate(-10 200 110)">
          <rect x="120" y="60" width="160" height="100" rx="12" fill="rgba(255, 255, 255, 0.07)" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="1" style={{ backdropFilter: 'blur(10px)' }} />
          <circle cx="150" cy="90" r="16" fill="linear-gradient(to right, #ec4899, #8b5cf6)" />
          <rect x="178" y="80" width="80" height="10" rx="5" fill="#fff" />
          <rect x="178" y="96" width="55" height="8" rx="4" fill="rgba(255,255,255,0.5)" />
          <rect x="140" y="125" width="120" height="18" rx="9" fill="#06b6d4" />
        </g>
        {/* Decorative Grid particles */}
        <circle cx="80" cy="50" r="3" fill="#fff" opacity="0.3" />
        <circle cx="320" cy="170" r="4" fill="#ec4899" opacity="0.5" />
        <circle cx="340" cy="60" r="2" fill="#06b6d4" opacity="0.6" />
      </svg>
    );
  } else {
    // utilities / terminal style
    return (
      <svg viewBox="0 0 400 220" width="100%" height="100%" style={{ background: 'linear-gradient(135deg, #050b14 0%, #0c0817 100%)' }}>
        <rect x="25" y="25" width="350" height="170" rx="8" fill="#06040c" stroke="#39ff14" strokeOpacity="0.15" strokeWidth="2" />
        {/* Terminal Header */}
        <path d="M25 50 L375 50" stroke="rgba(57, 255, 20, 0.15)" strokeWidth="1" />
        <circle cx="45" cy="38" r="4" fill="#ff5f56" />
        <circle cx="57" cy="38" r="4" fill="#ffbd2e" />
        <circle cx="69" cy="38" r="4" fill="#27c93f" />
        <text x="90" y="42" fill="#9ca3af" fontFamily="monospace" fontSize="10">system_kernel_v1.0.sh</text>
        {/* Code Content */}
        <text x="45" y="80" fill="#39ff14" fontFamily="monospace" fontSize="12">&gt; npm run dev:core</text>
        <text x="45" y="102" fill="#facc15" fontFamily="monospace" fontSize="11">[info] compiling files...</text>
        <text x="45" y="122" fill="#06b6d4" fontFamily="monospace" fontSize="11">[ready] port 3000 initialized.</text>
        <text x="45" y="142" fill="#fff" fontFamily="monospace" fontSize="11">&gt; load success in 142ms</text>
        <text x="45" y="165" fill="#ff007f" fontFamily="monospace" fontSize="12" blink="true">&gt; _</text>
      </svg>
    );
  }
};

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('shivk-portfolio-theme') || 'cosmic';
  });
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  
  // Retro Terminal/Game Clicker System
  const [devPower, setDevPower] = useState(() => {
    return parseInt(localStorage.getItem('shivk-dev-power')) || 0;
  });
  const [clickEffectMsg, setClickEffectMsg] = useState('');
  
  // Contact State
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  // Custom skills percentage list
  const skillsData = [
    { name: 'React.js & Next.js', percent: 95, category: 'frontend' },
    { name: 'CSS3 / Glassmorphism / Tailwind', percent: 90, category: 'frontend' },
    { name: 'JavaScript & TypeScript', percent: 88, category: 'frontend' },
    { name: 'Node.js & Express', percent: 85, category: 'backend' },
    { name: 'Java & Spring Boot', percent: 80, category: 'backend' },
    { name: 'REST APIs & WebSockets', percent: 87, category: 'backend' },
    { name: 'Vite & Webpack Configurations', percent: 82, category: 'tools' },
    { name: 'Git & GitHub Collaboration', percent: 92, category: 'tools' },
    { name: 'Docker & Microservices', percent: 75, category: 'tools' }
  ];

  // Dynamic Project database
  const projects = [
    {
      id: 1,
      title: 'Aetheria Cloud Portal',
      category: 'Web Apps',
      desc: 'Next-generation hyper-immersive decentralized dashboard interface supporting multiple workspaces, glassmorphic analytics graphs, and collaborative canvas interfaces.',
      tech: ['React', 'Vite', 'CSS Grid', 'WebSockets'],
      type: 'dashboard',
      longDesc: 'Aetheria Portal delivers cloud performance statistics directly to the browser with beautiful animations. Designed with high-performance CSS Grid layouts, real-time chart modules using custom SVGs, and live telemetry webhooks. Fully responsive across desktop, tablet, and mobile.'
    },
    {
      id: 2,
      title: 'Nova UI Component Kit',
      category: 'Design',
      desc: 'A premium designer-focused glassmorphism component toolkit boasting dynamic glowing outlines, fluid hover-states, and custom variable-based accessibility modes.',
      tech: ['React', 'CSS Variables', 'Figma', 'Storybook'],
      type: 'design',
      longDesc: 'Nova UI provides responsive structural primitives allowing developer teams to bootstrap high-fidelity portfolios and modern user panels. Every component features dynamic hover keyframes, custom-tuned spring scales, and interactive shadows.'
    },
    {
      id: 3,
      title: 'Vesper Crypt Key-Vault',
      category: 'Utilities',
      desc: 'High-performance offline utility dashboard for monitoring background scripts, system-wide key rotators, and complex visual logs directly in terminal-esque containers.',
      tech: ['TypeScript', 'Vite', 'WebCrypto', 'Shell'],
      type: 'utility',
      longDesc: 'Vesper Crypt uses low-level algorithms, visualizes key entropy curves with custom elements, and provides system engineers a lightweight diagnostics view. Fully customizable via multiple distinct retro themes.'
    },
    {
      id: 4,
      title: 'OmniChat Canvas Engine',
      category: 'Web Apps',
      desc: 'Real-time interactive collaboration suite combining digital whiteboard tools and direct multi-room audio connections over custom WebRTC nodes.',
      tech: ['Next.js', 'WebRTC', 'Canvas API', 'Node.js'],
      type: 'dashboard',
      longDesc: 'OmniChat links multiple remote users onto a synced HTML5 Canvas space. Canvas lines and vectors render across clients in under 15ms. Supports high-quality room structures and automatic browser permission protocols.'
    },
    {
      id: 5,
      title: 'Cosmic Snip CLI Manager',
      category: 'Utilities',
      desc: 'A developer productivity toolbox that stores, schedules, and executes code snippets with a lightning-fast responsive search index.',
      tech: ['React', 'IndexedDB', 'Shell', 'Node.js'],
      type: 'utility',
      longDesc: 'Cosmic Snip runs directly in-browser using IndexedDB caching. Developers can categorize utility scripts, configure hotkeys, and copy code snippets instantly. Features rich styling, micro-hover controls, and custom toast indicators.'
    }
  ];

  // Projects filter logic
  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  // Monitor scroll for styling navigation
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update theme helper
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('shivk-portfolio-theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  // Set initial theme on HTML tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Clicker game logic
  const handleDevClick = () => {
    const nextPower = devPower + 1;
    setDevPower(nextPower);
    localStorage.setItem('shivk-dev-power', nextPower.toString());

    // Random funny developer messages on click
    const funMsgs = [
      '+1 Line of Clean Code!',
      'Coffee consumed! ☕',
      'Bugs squashed! 🐛',
      'Production server saved!',
      'StackOverflow answer copied!',
      'Git merge conflict solved! 🎉',
      'Vite compiled in 1.2ms!',
      'Added a glowing div!'
    ];
    const randMsg = funMsgs[Math.floor(Math.random() * funMsgs.length)];
    setClickEffectMsg(randMsg);

    // Timeout to clear message
    setTimeout(() => {
      setClickEffectMsg('');
    }, 900);
  };

  // Dev Class based on score
  const getDevLevel = () => {
    if (devPower < 10) return { title: 'Junior Hello-Worlder 👶', badge: 'Tier 1' };
    if (devPower < 35) return { title: 'Coffee-Fueled Bug Smasher ☕', badge: 'Tier 2' };
    if (devPower < 80) return { title: 'StackOverflow Archeologist 🔍', badge: 'Tier 3' };
    if (devPower < 160) return { title: '10x Ninja Architect 🥷', badge: 'Tier 4' };
    return { title: 'Silicon Valley Demi-God ⚡', badge: 'Tier 5' };
  };

  const currentDevLevel = getDevLevel();

  // Handle contact form submission
  const handleSubmitContact = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setContactSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // reset success screen after 5 seconds
    setTimeout(() => {
      setContactSubmitted(false);
    }, 5000);
  };

  return (
    <div className="app-container">
      {/* Particle interactive background */}
      <ParticleCanvas theme={theme} />
      <div className="grid-bg"></div>

      {/* Glow blobs */}
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob blob-2"></div>
      <div className="glow-blob blob-3"></div>

      {/* Premium Glass Header Navigation */}
      <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#hero" className="logo-container">
            <span>SHIVK</span>
            <div className="logo-dot"></div>
          </a>

          <ul className="nav-links">
            <li><a href="#hero" className="nav-link">Home</a></li>
            <li><a href="#projects" className="nav-link">Projects</a></li>
            <li><a href="#skills" className="nav-link">Skills</a></li>
            <li><a href="#experience" className="nav-link">Timeline</a></li>
            <li><a href="#game" className="nav-link">Interactive Game</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>

          <div className="nav-actions">
            {/* Theme Selector */}
            <div className="theme-selector">
              <button 
                title="Cosmic Dark" 
                className={`theme-btn ${theme === 'cosmic' ? 'active' : ''}`}
                onClick={() => handleThemeChange('cosmic')}
              >
                🌌
              </button>
              <button 
                title="Light Mode" 
                className={`theme-btn ${theme === 'light' ? 'active' : ''}`}
                onClick={() => handleThemeChange('light')}
              >
                ☀️
              </button>
              <button 
                title="Cyberpunk Mode" 
                className={`theme-btn ${theme === 'cyberpunk' ? 'active' : ''}`}
                onClick={() => handleThemeChange('cyberpunk')}
              >
                ⚡
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section">
        <div className="hero-content">
          <div className="hero-tagline">
            <div className="hero-pulse-dot"></div>
            <span>AVAILABLE FOR FULL-STACK COLLABORATION</span>
          </div>

          <div className="hero-title">
            <span className="title-lg gradient-text">CREATIVE</span>
            <span className="title-lg" style={{ color: 'var(--text-primary)' }}>DEV PORTFOLIO</span>
          </div>

          <p className="hero-description">
            Hi, I'm <strong style={{ color: 'var(--accent-2)' }}>Shivk</strong>. I construct ultra-fast responsive web applications with stunning glassmorphic visual aesthetics, engaging micro-interactions, and robust scalable backends.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary">
              Explore Work
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 13l-7 7-7-7m14-6l-7 7-7-7" />
              </svg>
            </a>
            <a href="#contact" className="btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>

        {/* Floating Developer visual graphics (Wow factor) */}
        <div className="hero-visual">
          <div className="visual-canvas">
            <div className="visual-ring-outer"></div>
            <div className="visual-ring-inner"></div>
            <div className="visual-main-glow"></div>
            
            <div className="visual-avatar-card glass-panel">
              <svg viewBox="0 0 100 100" width="80%" height="80%" style={{ opacity: 0.85 }}>
                <defs>
                  <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent-1)" />
                    <stop offset="100%" stopColor="var(--accent-2)" />
                  </linearGradient>
                </defs>
                {/* Abstract Developer Vector */}
                <circle cx="50" cy="40" r="18" fill="url(#avatar-grad)" />
                <path d="M 22 80 C 22 62, 78 62, 78 80" fill="url(#avatar-grad)" />
                <path d="M 40 40 L 45 42 L 50 40 L 55 42 L 60 40" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" />
              </svg>
            </div>

            {/* Micro badges floating around */}
            <div className="visual-float-badge badge-react">
              <span>⚛️ React 19</span>
            </div>
            <div className="visual-float-badge badge-node">
              <span>☕ Java Spring</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Showcase</span>
          <h2 className="title-md section-title">Featured Creations</h2>
          <p className="section-desc">
            A hand-picked catalog of full stack engineering projects showcasing modern web designs, optimized animations, and reliable code architectures.
          </p>
        </div>

        {/* Interactive filtering controls */}
        <div className="portfolio-filters">
          {['All', 'Web Apps', 'Design', 'Utilities'].map((filter) => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((p) => (
            <div 
              key={p.id} 
              className="project-card glass-panel"
              onClick={() => setSelectedProject(p)}
            >
              <div className="project-media">
                <ProjectSVG type={p.type} />
                <div className="project-overlay">
                  <span className="project-preview-hint">
                    Quick Preview 
                    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </span>
                </div>
              </div>
              <div className="project-content">
                <div>
                  <div className="project-meta">
                    <span className="project-category">{p.category}</span>
                  </div>
                  <h3 className="project-title">{p.title}</h3>
                  <p className="project-description">{p.desc}</p>
                </div>
                <div className="project-tags">
                  {p.tech.map((t, idx) => (
                    <span key={idx} className="project-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Competency Section */}
      <section id="skills" className="section-container" style={{ background: 'rgba(255,255,255,0.01)', borderY: '1px solid var(--border-glass)' }}>
        <div className="section-header">
          <span className="section-subtitle">Skills</span>
          <h2 className="title-md section-title">Tech Competence</h2>
          <p className="section-desc">
            Leveraging a modern ecosystem of specialized frontend components, backend database nodes, and system scripts to build high-performance tools.
          </p>
        </div>

        <div className="skills-grid">
          {/* Frontend Category */}
          <div className="skill-category-card glass-panel">
            <h3 className="skill-category-title">
              <span className="skill-category-icon">✨</span>
              Frontend & Styling
            </h3>
            <div className="skills-list">
              {skillsData.filter(s => s.category === 'frontend').map((s, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-pct">{s.percent}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <div className="skill-progress-fill" style={{ width: `${s.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Category */}
          <div className="skill-category-card glass-panel">
            <h3 className="skill-category-title">
              <span className="skill-category-icon">⚙️</span>
              Backend Systems
            </h3>
            <div className="skills-list">
              {skillsData.filter(s => s.category === 'backend').map((s, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-pct">{s.percent}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <div className="skill-progress-fill" style={{ width: `${s.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DevOps & Tools Category */}
          <div className="skill-category-card glass-panel">
            <h3 className="skill-category-title">
              <span className="skill-category-icon">🛠️</span>
              Development Tools
            </h3>
            <div className="skills-list">
              {skillsData.filter(s => s.category === 'tools').map((s, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-pct">{s.percent}%</span>
                  </div>
                  <div className="skill-progress-track">
                    <div className="skill-progress-fill" style={{ width: `${s.percent}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap Experience Timeline */}
      <section id="experience" className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Roadmap</span>
          <h2 className="title-md section-title">My Journey</h2>
          <p className="section-desc">
            Tracing academic milestones, complex software build deployments, and open-source contributions.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-panel glass-panel">
              <span className="timeline-date">2025 - PRESENT</span>
              <h3 className="timeline-title">Lead Full-Stack Web Architect</h3>
              <div className="timeline-company">Independent Freelance & Contracts</div>
              <p className="timeline-desc">
                Architecting interactive dashboards and reactive visual projects for early-stage clients. Optimizing client startup speed by converting legacy apps into modular Vite-based React instances.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-panel glass-panel">
              <span className="timeline-date">2024 - 2025</span>
              <h3 className="timeline-title">Software Engineering Associate</h3>
              <div className="timeline-company">NexGen TechLabs</div>
              <p className="timeline-desc">
                Developed responsive portal components and optimized SQL database hooks. Worked closely with product UI design teams implementing custom dark/light glass panels and interactive SVG wireframes.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker"></div>
            <div className="timeline-panel glass-panel">
              <span className="timeline-date">2022 - 2024</span>
              <h3 className="timeline-title">BS Computer Science & Applications</h3>
              <div className="timeline-company">State University</div>
              <p className="timeline-desc">
                Built foundational knowledge in object-oriented paradigms (Java, C++), database designs, data structures, and responsive user-interface algorithms.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WOW Factor: Interactive Dev Clicker Game */}
      <section id="game" className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Interactive Play</span>
          <h2 className="title-md section-title">Developer Energy Booster</h2>
          <p className="section-desc">
            Boost your virtual dev power by clicking the motherboard core. Unlock legendary ranks and see how many lines of code you can compile!
          </p>
        </div>

        <div className="clicker-box glass-panel">
          <div className="terminal-header">
            <div className="terminal-dots">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <div className="terminal-title">dev_clicker_engine.exe</div>
            <div style={{ width: '40px' }}></div>
          </div>

          <div className="clicker-score-row">
            <div className="clicker-stat">
              <span className="clicker-stat-lbl">Lines Written</span>
              <span className="clicker-stat-val">{devPower}</span>
            </div>
            <div className="clicker-stat">
              <span className="clicker-stat-lbl">Developer Rank</span>
              <span className="clicker-stat-val" style={{ fontSize: '1.4rem', color: 'var(--accent-1)', display: 'flex', alignItems: 'center', height: '100%' }}>
                {currentDevLevel.title}
              </span>
            </div>
          </div>

          {/* Interactive Core Button */}
          <button 
            type="button" 
            className="clicker-btn-interactive"
            onClick={handleDevClick}
          >
            <span className="clicker-icon">💻</span>
            <span className="clicker-btn-lbl">COMPILE CODE</span>
            
            {/* Visual glow absolute badge */}
            <span style={{ position: 'absolute', bottom: '10px', fontSize: '0.65rem', color: 'var(--text-muted)' }}>
              {currentDevLevel.badge}
            </span>
          </button>

          {/* Click Toast Effect */}
          {clickEffectMsg && (
            <p className="clicker-multiplier-hint" style={{ animation: 'pulse-slow 0.4s ease' }}>
              {clickEffectMsg}
            </p>
          )}

          {/* Unlockable funny tags */}
          <div className="clicker-achievements">
            {devPower >= 10 && (
              <span className="clicker-achievement-badge">
                🔓 Unlocked: Coffee Dependency Active ☕
              </span>
            )}
            {devPower >= 35 && (
              <span className="clicker-achievement-badge" style={{ borderColor: 'var(--accent-2)', color: 'var(--accent-2)', background: 'rgba(6,182,212,0.1)' }}>
                🔓 Unlocked: StackOverflow Guru status 🧙‍♂️
              </span>
            )}
            {devPower >= 80 && (
              <span className="clicker-achievement-badge" style={{ borderColor: '#10b981', color: '#10b981', background: 'rgba(16,185,129,0.1)' }}>
                🔓 Unlocked: Master Refactorist 🧬
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container">
        <div className="section-header">
          <span className="section-subtitle">Reach Out</span>
          <h2 className="title-md section-title">Start a Conversation</h2>
          <p className="section-desc">
            Have a project, a job offer, or just want to chat about developer animations? Fill out the dynamic contact form below.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info Details */}
          <div className="contact-info-panel">
            <h3 className="title-md" style={{ fontSize: '1.6rem', fontFamily: 'var(--font-sans)' }}>
              Let's craft something <span className="gradient-text" style={{ fontWeight: '800' }}>extraordinary</span>.
            </h3>
            
            <div className="contact-card-sub">
              <div className="contact-card-icon">✉️</div>
              <div className="contact-card-text">
                <span className="contact-lbl">Email Direct</span>
                <span className="contact-val">shivk.dev@outlook.com</span>
              </div>
            </div>

            <div className="contact-card-sub">
              <div className="contact-card-icon">📍</div>
              <div className="contact-card-text">
                <span className="contact-lbl">Location</span>
                <span className="contact-val">Remote / Asia / Global</span>
              </div>
            </div>

            <div className="social-links">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="social-btn" title="GitHub">🐙</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="social-btn" title="LinkedIn">💼</a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="social-btn" title="Twitter / X">🐦</a>
            </div>
          </div>

          {/* Message Form */}
          <div className="contact-form-panel glass-panel">
            {contactSubmitted ? (
              <div className="form-success-alert" style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem', padding: '3rem' }}>
                <span style={{ fontSize: '3rem' }}>✉️</span>
                <h3 style={{ color: '#10b981', fontFamily: 'var(--font-mono)' }}>Message Dispatched!</h3>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Thank you for reaching out. Shivk will review your submission and reply shortly!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitContact}>
                <div className="form-group-row">
                  <div className="form-group">
                    <label className="form-label">NAME</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. John Doe" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      className="form-input" 
                      placeholder="e.g. john@example.com" 
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">YOUR MESSAGE</label>
                  <textarea 
                    className="form-input" 
                    placeholder="Describe your project, timeline, or inquiries..." 
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-copyright">
            © {new Date().getFullYear()} Shivk. Engineered with React 19 & Vite.
          </div>
          <div className="footer-copyright" style={{ color: 'var(--accent-2)' }}>
            Designed for high performance.
          </div>
        </div>
      </footer>

      {/* Premium Detail Modal Popup */}
      {selectedProject && (
        <div className="modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="modal-content-card glass-panel" onClick={(e) => e.stopPropagation()}>
            <button 
              type="button" 
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            
            <div className="modal-media">
              <ProjectSVG type={selectedProject.type} />
            </div>

            <div className="modal-meta">
              <span className="project-category">{selectedProject.category}</span>
            </div>

            <h2 className="modal-title">{selectedProject.title}</h2>
            
            <p className="modal-body">{selectedProject.longDesc}</p>

            <div className="project-tags" style={{ marginBottom: '2rem' }}>
              {selectedProject.tech.map((t, idx) => (
                <span key={idx} className="project-tag" style={{ fontSize: '0.85rem', padding: '0.3rem 0.8rem' }}>{t}</span>
              ))}
            </div>

            <div className="modal-actions">
              <a href="#contact" className="btn-primary" onClick={() => setSelectedProject(null)}>
                Discuss Project
              </a>
              <button 
                type="button" 
                className="btn-secondary"
                onClick={() => setSelectedProject(null)}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
