import { motion } from 'framer-motion';

interface SectionHeaderProps {
  label: string;
  heading: string;
}

export function SectionHeader({ label, heading }: SectionHeaderProps) {
  return (
    <div className="mb-8 md:mb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex flex-col gap-4"
      >
        <span className="text-[var(--color-text-secondary)] text-xs font-medium tracking-[0.1em] uppercase">
          {label}
        </span>
        <h2 className="text-2xl md:text-4xl font-medium tracking-tight text-[var(--color-text-primary)]">
          {heading}
        </h2>
      </motion.div>
    </div>
  );
}
