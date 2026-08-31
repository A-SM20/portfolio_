import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  return (
    <section id="contact" className="py-32 md:py-48 border-b border-[var(--color-border-base)]">
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10">
        <SectionHeader label="04 — Contact" heading="" />
        
        <div className="-mt-8 md:-mt-12">
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] font-medium tracking-tight text-[var(--color-text-primary)] mb-8 max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Let's build something intelligent.
          </motion.h2>

          <motion.p 
            className="text-base md:text-lg text-[var(--color-text-secondary)] mb-16 max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            I'm open to software engineering, AI, backend, intelligent automation and robotics opportunities.
          </motion.p>

          <motion.div 
            className="flex flex-col md:flex-row gap-8 md:gap-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Primary Contact */}
            <a 
              href="mailto:ananthsm20@gmail.com"
              className="text-xl md:text-2xl font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-2 group"
            >
              ananthsm20@gmail.com
              <ArrowUpRight className="w-6 h-6 md:w-8 md:h-8 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>

            {/* Social Links */}
            <div className="flex items-center gap-8 mt-4 md:mt-0">
              <a 
                href="https://www.linkedin.com/in/ananth-s-mahadev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-1 group"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a 
                href="https://github.com/A-SM20"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors flex items-center gap-1 group"
              >
                GitHub
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
