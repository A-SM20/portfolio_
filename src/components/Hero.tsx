import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { LiquidCanvas } from './LiquidCanvas';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 min-h-[80vh] flex flex-col justify-center border-b border-[var(--color-border-base)] overflow-hidden">
      <LiquidCanvas />

      <div className="max-w-[1300px] mx-auto px-5 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">

        {/* Text Content */}
        <div className="lg:col-span-7  flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-gray-400 text-xs md:text-sm tracking-[0.1em] font-medium uppercase mb-6 block">
              AI · Robotics · Software
            </span>
          </motion.div>

          <motion.h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[1.15] font-medium text-white mb-6 drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Building intelligent systems that connect software, AI and the physical world.
          </motion.h1>

          <motion.p
            className="text-sm md:text-base text-gray-300 max-w-xl mb-10 leading-[1.7] drop-shadow-md"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            I'm Ananth, an AI & Robotics Engineering student building intelligent agents, backend systems, machine-learning pipelines and robotics applications.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#work"
              className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 text-sm md:text-base font-medium hover:bg-gray-200 transition-colors duration-300 group"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View my work
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href="https://github.com/A-SM20"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition-colors duration-300 group text-sm md:text-base font-medium"
            >
              GitHub
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          {/* Metadata */}
          {/* <motion.div
            className="mt-16 md:mt-24 flex flex-wrap gap-x-8 gap-y-4 text-xs md:text-sm text-[var(--color-text-secondary)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex flex-col gap-1">
              <span className="uppercase tracking-widest text-[10px] text-[var(--color-border-base)]">Focus</span>
              <span>AI & Robotics Engineering</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="uppercase tracking-widest text-[10px] text-[var(--color-border-base)]">Institution</span>
              <span>VIT Chennai</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="uppercase tracking-widest text-[10px] text-[var(--color-border-base)]">Standing</span>
              <span>CGPA 9.02 / 10</span>
            </div>
          </motion.div> */}
        </div>

        {/* Visual Content */}
        <motion.div
          className="lg:col-span-5 h-[400px] lg:h-[600px] w-full relative flex items-center justify-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          {/* Abstract Engineering Visual */}
          <svg width="100%" height="100%" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="absolute inset-0 w-full h-full">
            {/* Grid */}
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-border-base)" strokeWidth="0.5" strokeOpacity="0.5" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Animated Nodes and Lines */}
            <motion.g
              animate={shouldReduceMotion ? {} : { rotate: [0, 1, 0, -1, 0] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
              style={{ transformOrigin: "center" }}
            >
              {/* Architecture base */}
              <rect x="100" y="200" width="200" height="200" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="4 4" opacity="0.3" />

              {/* Central Processor / Model */}
              <circle cx="200" cy="300" r="40" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" />
              <circle cx="200" cy="300" r="30" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1" strokeDasharray="2 2" />

              {/* Input Nodes */}
              <circle cx="80" cy="150" r="6" fill="rgba(255,255,255,0.9)" />
              <circle cx="80" cy="300" r="6" fill="rgba(255,255,255,0.9)" />
              <circle cx="80" cy="450" r="6" fill="rgba(255,255,255,0.9)" />

              {/* Output Nodes */}
              <circle cx="320" cy="220" r="6" fill="rgba(255,255,255,0.9)" />
              <circle cx="320" cy="380" r="6" fill="rgba(255,255,255,0.9)" />

              {/* Connections */}
              <path d="M 86 150 Q 140 150 170 275" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              <path d="M 86 300 L 160 300" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              <path d="M 86 450 Q 140 450 170 325" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

              <path d="M 240 300 Q 280 300 314 220" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
              <path d="M 240 300 Q 280 300 314 380" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

              {/* Moving data packets (blue accent) */}
              {!shouldReduceMotion && (
                <>
                  <motion.circle
                    cx="86" cy="300" r="3" fill="var(--color-accent)"
                    animate={{ cx: [86, 160], opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="240" cy="300" r="3" fill="var(--color-accent)"
                    animate={{ cx: [240, 314], cy: [300, 220], opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
                  />
                </>
              )}
            </motion.g>

            {/* Geometric / Robotic elements */}
            <path d="M 350 50 L 350 100 L 380 100" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="348" y="48" width="4" height="4" fill="var(--color-accent)" />
            <text x="355" y="90" fontSize="8" fill="rgba(255,255,255,0.6)" fontFamily="monospace" letterSpacing="0.1em">SYS.ACTUATOR</text>

            <path d="M 50 550 L 50 500 L 20 500" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
            <rect x="48" y="548" width="4" height="4" fill="var(--color-accent)" />
            <text x="55" y="540" fontSize="8" fill="rgba(255,255,255,0.6)" fontFamily="monospace" letterSpacing="0.1em">DAT.SENSOR</text>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
