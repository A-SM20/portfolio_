import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import LineSidebar from './LineSidebar';

const navLinks = [
  { name: 'Work', href: '#work' },
  { name: 'Experience', href: '#experience' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = navLinks.map(link => link.href.substring(1));
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled ? 'bg-[var(--color-bg-base)]/80 backdrop-blur-md border-b border-[var(--color-border-base)] py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-[1300px] mx-auto px-5 lg:px-10 flex justify-between items-center">
        {/* Brand & Logo */}
        <a 
          href="#"
          className="flex items-center gap-3 text-[var(--color-text-primary)] hover:opacity-80 transition-opacity"
          onClick={(e) => {
             e.preventDefault();
             window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="text-lg font-medium tracking-tight">Ananth S Mahadev</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm">
          <ul className="flex items-center space-x-6 text-[var(--color-text-secondary)]">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href}
                  className={`hover:text-[var(--color-accent)] transition-colors duration-200 relative ${
                    activeSection === link.href.substring(1) ? 'text-[var(--color-text-primary)]' : ''
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {link.name}
                  {activeSection === link.href.substring(1) && (
                    <motion.div 
                      layoutId="activeSection"
                      className="absolute -bottom-1 left-0 right-0 h-[1px] bg-[var(--color-accent)]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-3 border border-[rgba(230,229,226,0.8)] bg-white/40 backdrop-blur-md rounded-2xl px-4 py-2 text-xs">
            <span className="text-[rgba(17,17,17,0.45)]">Local time</span>
            <span className="font-medium text-[#111] min-w-[3.5rem] flex items-center justify-center">
              {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
            </span>
          </div>
          
          <button 
            className="flex items-center gap-2 border border-[rgba(230,229,226,0.8)] bg-white/40 backdrop-blur-md rounded-2xl px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-white/70 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="w-4 h-4" />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Fullscreen Overlay Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[var(--color-bg-base)] flex flex-col justify-center px-5 lg:px-10"
          >
            <button 
              className="absolute top-6 right-5 lg:right-10 flex items-center gap-2 border border-[rgba(230,229,226,0.8)] bg-white/40 backdrop-blur-md rounded-2xl px-4 py-2 text-xs font-medium uppercase tracking-wider hover:bg-white/70 transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-4 h-4" />
              <span>Close</span>
            </button>
            
            <div className="mt-16">
              <LineSidebar 
                items={navLinks.map(l => l.name)}
                accentColor="var(--color-accent)"
                textColor="var(--color-text-primary)"
                markerColor="rgba(15,16,18,0.2)"
                fontSize={3.5}
                itemGap={32}
                maxShift={40}
                proximityRadius={150}
                onItemClick={(index) => {
                  const href = navLinks[index].href;
                  document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
              />
            </div>
            
            <div className="absolute bottom-10 left-5 lg:left-10 right-5 lg:right-10 pt-8 border-t border-[var(--color-border-base)] flex items-center justify-between">
              <a 
                href="#contact" 
                className="flex items-center gap-2 text-xl font-medium text-[var(--color-text-primary)] hover:text-[var(--color-accent)] transition-colors"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  setIsMobileMenuOpen(false);
                }}
              >
                Let's connect
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
