import { motion, useReducedMotion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="about" className="py-24 md:py-32 border-b border-[var(--color-border-base)] bg-[var(--color-bg-alt)]">
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10">
        <SectionHeader label="03 — About" heading="Engineer by curiosity. Builder by habit." />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Text Content */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-base md:text-lg text-[var(--color-text-secondary)] leading-relaxed space-y-6 max-w-2xl"
            >
              <p>
                I'm Ananth, an AI and Robotics Engineering student at Vellore Institute of Technology, Chennai.
              </p>
              <p>
                I enjoy building systems where artificial intelligence meets real engineering — from autonomous software agents and machine-learning pipelines to cloud-backed applications and robotics.
              </p>
              <p>
                My interests sit across AI, backend engineering, intelligent automation and robotics. I like taking ideas from architecture to implementation, testing and deployment.
              </p>
            </motion.div>
          </div>

          {/* Small Abstract Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div 
              className="w-full max-w-[400px] aspect-square relative border border-[var(--color-border-base)] bg-white/50"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <svg width="100%" height="100%" viewBox="0 0 400 400" className="absolute inset-0">
                <defs>
                  <pattern id="small-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--color-border-base)" strokeWidth="0.5" strokeOpacity="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#small-grid)" />
                
                {/* AI + CODE + MACHINES visual */}
                <g stroke="var(--color-text-primary)" strokeWidth="1" fill="none">
                  {/* AI Node */}
                  <circle cx="200" cy="120" r="40" />
                  <text x="200" y="124" fontSize="12" fill="var(--color-text-primary)" stroke="none" textAnchor="middle" fontFamily="monospace">AI</text>
                  
                  {/* Code Node */}
                  <rect x="80" y="220" width="80" height="60" />
                  <text x="120" y="254" fontSize="12" fill="var(--color-text-primary)" stroke="none" textAnchor="middle" fontFamily="monospace">CODE</text>
                  
                  {/* Machines Node */}
                  <polygon points="280,220 360,220 320,280" />
                  <text x="320" y="250" fontSize="10" fill="var(--color-text-primary)" stroke="none" textAnchor="middle" fontFamily="monospace">MACHINES</text>
                </g>

                {/* Connectors */}
                <g stroke="var(--color-text-secondary)" strokeWidth="1" strokeDasharray="2 4" fill="none">
                  <path d="M 180 155 L 140 220" />
                  <path d="M 220 155 L 290 220" />
                  <path d="M 160 250 L 290 250" />
                </g>

                {/* Animated Scanner line */}
                {!shouldReduceMotion && (
                  <motion.line 
                    x1="0" y1="0" x2="400" y2="0" 
                    stroke="var(--color-accent)" strokeWidth="1" opacity="0.5"
                    animate={{ y1: [0, 400, 0], y2: [0, 400, 0] }}
                    transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                  />
                )}
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
