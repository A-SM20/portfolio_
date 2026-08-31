import { Analytics } from '@vercel/analytics/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { FeaturedWork } from './components/FeaturedWork';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-[var(--color-bg-base)] min-h-screen text-[var(--color-text-primary)] selection:bg-[var(--color-accent)] selection:text-[var(--color-white)]">
      <Navigation />

      <main>
        <Hero />
        <FeaturedWork />
        <Experience />
        <About />
        <Contact />
      </main>

      <Footer />
      <Analytics />
    </div>
  );
}

export default App;
