import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const projects = [
  {
    id: 'fixforge',
    title: 'FixForge',
    category: 'Autonomous Software Engineering',
    description: 'An autonomous GitHub issue fixer that analyzes repository context, generates multi-file patches, validates changes, and retries failed fixes through a controlled agent workflow.',
    technology: ['FastAPI', 'PostgreSQL', 'Gemini', 'GitHub API', 'React', 'TypeScript'],
    highlights: ['5-state agent workflow', '42 passing tests', 'Self-healing retry loop'],
    links: {
      live: 'https://fix-forge.vercel.app',
      github: 'https://github.com/A-SM20/FixForge'
    },
    Visual: ({ shouldReduceMotion: _shouldReduceMotion }: { shouldReduceMotion: boolean | null }) => (
      <svg width="100%" height="100%" viewBox="0 0 600 400" className="absolute inset-0 bg-[var(--color-bg-base)]">
        <pattern id="dot-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--color-border-base)" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#dot-grid)" />
        
        {/* Workflow boxes */}
        <g stroke="var(--color-text-primary)" strokeWidth="1" fill="var(--color-bg-base)">
          <rect x="50" y="180" width="80" height="40" />
          <rect x="170" y="180" width="80" height="40" />
          <rect x="290" y="120" width="80" height="160" stroke="var(--color-accent)" strokeWidth="1.5" />
          <rect x="410" y="180" width="80" height="40" />
          <rect x="530" y="180" width="40" height="40" />
        </g>
        
        {/* Text */}
        <g fill="var(--color-text-primary)" fontSize="10" fontFamily="monospace" textAnchor="middle">
          <text x="90" y="204">ISSUE</text>
          <text x="210" y="204">ANALYZE</text>
          <text x="330" y="204" fill="var(--color-accent)">AGENT</text>
          <text x="450" y="204">PATCH</text>
          <text x="550" y="204">TEST</text>
        </g>

        {/* Connections */}
        <g stroke="var(--color-text-secondary)" strokeWidth="1" fill="none" strokeDasharray="4 2">
          <path d="M 130 200 L 170 200" />
          <path d="M 250 200 L 290 200" />
          <path d="M 370 200 L 410 200" />
          <path d="M 490 200 L 530 200" />
          
          {/* Retry loop */}
          <path d="M 550 220 Q 550 320 330 320 L 330 280" />
          <polygon points="330,280 326,288 334,288" fill="var(--color-text-secondary)" />
        </g>
      </svg>
    )
  },
  {
    id: 'fraud',
    title: 'Real-Time Fraud Detection',
    category: 'Intelligent Backend System',
    description: 'An event-driven fraud-scoring pipeline combining deterministic rules with machine-learning models to evaluate transactions in real time.',
    technology: ['Node.js', 'Express', 'Python', 'Redis', 'PostgreSQL', 'Docker'],
    highlights: ['91% ML recall', '~97% combined detection', 'Event-driven architecture'],
    models: ['Isolation Forest', 'Logistic Regression'],
    additional: ['JWT', 'RBAC', 'Prometheus', 'GitHub Actions', 'Jest', 'PyTest'],
    links: {
      live: 'https://fraud-detection-green.vercel.app/',
      github: 'https://github.com/A-SM20/fraud_detection'
    },
    Visual: ({ shouldReduceMotion: _shouldReduceMotion }: { shouldReduceMotion: boolean | null }) => (
      <svg width="100%" height="100%" viewBox="0 0 600 400" className="absolute inset-0 bg-white">
        <defs>
          <linearGradient id="data-flow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-border-base)" stopOpacity="0.2" />
            <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="var(--color-border-base)" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        
        {/* Abstract data flow lines */}
        <path d="M 0 100 Q 150 150 300 100 T 600 100" fill="none" stroke="url(#data-flow)" strokeWidth="2" />
        <path d="M 0 200 Q 150 150 300 200 T 600 200" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M 0 300 Q 150 350 300 300 T 600 300" fill="none" stroke="url(#data-flow)" strokeWidth="1" />
        
        {/* Pipeline stages */}
        <g stroke="var(--color-text-primary)" strokeWidth="1" fill="var(--color-bg-base)">
          <circle cx="100" cy="200" r="40" />
          <circle cx="300" cy="200" r="60" stroke="var(--color-accent)" strokeWidth="1.5" />
          <circle cx="500" cy="200" r="40" />
        </g>
        
        <g fill="var(--color-text-primary)" fontSize="10" fontFamily="monospace" textAnchor="middle">
          <text x="100" y="204">API / REDIS</text>
          <text x="300" y="196" fill="var(--color-accent)">ML ENSEMBLE</text>
          <text x="300" y="214" fontSize="8" fill="var(--color-text-secondary)">PYTHON WORKER</text>
          <text x="500" y="204">DECISION</text>
        </g>

        {/* Animated transaction points */}
        {!_shouldReduceMotion && (
          <g fill="var(--color-accent)">
            <motion.circle cx="0" cy="100" r="3" animate={{ cx: [0, 600] }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} />
            <motion.circle cx="0" cy="300" r="3" animate={{ cx: [0, 600] }} transition={{ repeat: Infinity, duration: 4.5, ease: "linear", delay: 1 }} />
          </g>
        )}
      </svg>
    )
  },
  {
    id: 'tpc',
    title: 'TPC Travels',
    category: 'Full-Stack / Cloud',
    description: 'A travel-tech platform for destination discovery and curated travel packages, built with Firebase authentication and cloud infrastructure.',
    technology: ['Firebase', 'JavaScript', 'Google OAuth', 'Cloud Firestore'],
    highlights: ['6 destinations', 'Google OAuth', 'Cloud Firestore'],
    links: {
      live: 'https://tpc-travels.web.app/',
      github: 'https://github.com/A-SM20/Tpc-Travels'
    },
    Visual: ({ shouldReduceMotion: _shouldReduceMotion }: { shouldReduceMotion: boolean | null }) => (
      <svg width="100%" height="100%" viewBox="0 0 600 400" className="absolute inset-0 bg-[#F9F9F9]">
        {/* Minimalist Topographic / Map contour lines */}
        <path d="M -50 50 Q 150 150 250 50 T 650 50" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 100 Q 120 180 280 100 T 650 100" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 150 Q 100 220 300 150 T 650 150" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 200 Q 80 250 320 200 T 650 200" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 250 Q 60 280 340 250 T 650 250" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 300 Q 40 310 360 300 T 650 300" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />
        <path d="M -50 350 Q 20 330 380 350 T 650 350" fill="none" stroke="var(--color-border-base)" strokeWidth="1" />

        {/* Location nodes */}
        <g stroke="var(--color-accent)" strokeWidth="2" fill="var(--color-white)">
          <circle cx="200" cy="180" r="6" />
          <circle cx="420" cy="220" r="4" />
          <circle cx="500" cy="120" r="5" />
        </g>
        
        <g stroke="none" fill="var(--color-text-secondary)" fontSize="10" fontFamily="sans-serif">
          <text x="215" y="184">DST.01</text>
          <text x="430" y="224">DST.02</text>
          <text x="515" y="124">DST.03</text>
        </g>
        
        {/* Cloud database visualization */}
        <rect x="40" y="40" width="80" height="60" fill="var(--color-white)" stroke="var(--color-text-primary)" strokeWidth="1" />
        <line x1="40" y1="55" x2="120" y2="55" stroke="var(--color-border-base)" strokeWidth="1" />
        <line x1="40" y1="70" x2="120" y2="70" stroke="var(--color-border-base)" strokeWidth="1" />
        <line x1="40" y1="85" x2="120" y2="85" stroke="var(--color-border-base)" strokeWidth="1" />
        <text x="80" y="30" fontSize="10" fill="var(--color-text-primary)" textAnchor="middle" fontFamily="monospace">FIRESTORE</text>
      </svg>
    )
  }
];

export function FeaturedWork() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="work" className="py-24 md:py-32 border-b border-[var(--color-border-base)] bg-[var(--color-bg-alt)] relative overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10">
        <SectionHeader label="01 — Featured Work" heading="Systems I've built." />

        <div className="flex flex-col gap-32">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;

            return (
              <motion.div 
                key={project.id}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-16 group`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Visual */}
                <div className="w-full lg:w-3/5 aspect-video md:aspect-[4/3] relative border border-[var(--color-border-base)] overflow-hidden bg-[var(--color-white)]">
                  <motion.div 
                    className="absolute inset-0 w-full h-full"
                    whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <project.Visual shouldReduceMotion={shouldReduceMotion} />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-2/5 flex flex-col justify-center">
                  <span className="text-[var(--color-text-secondary)] text-xs tracking-[0.1em] font-medium uppercase mb-4 block">
                    {project.category}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-medium tracking-tight text-[var(--color-text-primary)] mb-6 transition-transform duration-500 group-hover:translate-x-1">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm md:text-base text-[var(--color-text-secondary)] mb-8 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-4 mb-8">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] uppercase tracking-widest text-[var(--color-border-base)]">Stack</span>
                      <div className="flex flex-wrap gap-2">
                        {project.technology.map(tech => (
                          <span key={tech} className="text-xs text-[var(--color-text-primary)] border border-[var(--color-border-base)] px-2 py-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 mb-10">
                    <span className="text-[10px] uppercase tracking-widest text-[var(--color-border-base)]">Highlights</span>
                    <ul className="text-sm text-[var(--color-text-secondary)] space-y-1">
                      {project.highlights.map(highlight => (
                        <li key={highlight} className="flex items-center gap-2">
                          <span className="w-1 h-1 bg-[var(--color-border-base)] rounded-full block" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-6 mt-auto">
                    <a 
                      href={project.links.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      View Live 
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <a 
                      href={project.links.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      Source Code 
                      <Code className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
