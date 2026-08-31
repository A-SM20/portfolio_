import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const experiences = [
  {
    company: 'Piegen Innovation and Robotics',
    role: 'Project Intern',
    period: 'June 2026 — July 2026',
    location: 'Kochi, India',
    description: 'Assisted in the development, testing and evaluation of industrial robotic products for research and prototype validation.',
    additional: 'Conducted research for robotics lab setup, including hardware selection, workspace planning and engineering best practices.',
    tech: []
  },
  {
    company: 'Skysmile Technologies',
    role: 'AI Intern',
    period: 'May 2025 — June 2025',
    location: 'Thiruvananthapuram, India',
    description: 'Built Nocturn, an AI chatbot for RFID attendance queries using Dialogflow CX, Vertex AI, Flask and Google Cloud.',
    additional: 'Implemented semantic search and secure cloud-based attendance retrieval for conversational automation.',
    tech: ['Dialogflow CX', 'Vertex AI', 'Flask', 'Google Cloud']
  },
  {
    company: 'IPSR Solutions',
    role: 'AI Intern',
    period: 'May 2025 — June 2025',
    location: 'Remote, India',
    description: 'Performed AI-driven data analysis using Python and developed interactive Power BI dashboards.',
    additional: 'Contributed to a RAG-based chatbot using LLMs and vector retrieval for context-aware responses.',
    tech: ['Python', 'Power BI', 'RAG', 'LLMs', 'Vector Retrieval']
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 border-b border-[var(--color-border-base)] bg-[var(--color-bg-mute)]">
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10">
        <SectionHeader label="02 — Experience" heading="Where I've worked." />

        <div className="flex flex-col">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="py-12 border-t border-[var(--color-border-base)] group"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
                
                {/* Meta */}
                <div className="md:col-span-4 flex flex-col gap-1">
                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                    {exp.period}
                  </span>
                  <span className="text-sm text-[var(--color-border-base)] hidden md:block">
                    {exp.location}
                  </span>
                </div>

                {/* Content */}
                <div className="md:col-span-8 flex flex-col">
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight text-[var(--color-text-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                    {exp.company}
                  </h3>
                  <span className="text-[var(--color-text-secondary)] font-medium mb-6">
                    {exp.role}
                  </span>
                  
                  <div className="max-w-2xl">
                    <p className="text-sm md:text-base text-[var(--color-text-secondary)] mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <p className="text-sm md:text-base text-[var(--color-text-secondary)] mb-6 leading-relaxed">
                      {exp.additional}
                    </p>
                    
                    {exp.tech.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-4">
                        {exp.tech.map(tech => (
                          <span key={tech} className="text-xs text-[var(--color-text-primary)] border border-[var(--color-border-base)] px-2 py-1">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
