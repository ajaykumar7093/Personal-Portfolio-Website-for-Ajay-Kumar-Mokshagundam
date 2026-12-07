import { useState } from 'react';
import About from './components/About';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Education from './components/Education';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import PlaceholderModal from './components/PlaceholderModal';
import Projects from './components/Projects';
import ResumeModal from './components/ResumeModal';
import Skills from './components/Skills';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [placeholderModal, setPlaceholderModal] = useState(null);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb ambient-orb--blue" />
        <div className="ambient-orb ambient-orb--purple" />
        <div className="ambient-orb ambient-orb--deep" />
      </div>

      <div className="app-shell">
        <Navbar onOpenResume={() => setResumeOpen(true)} />

        <main id="main-content">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            onOpenPlaceholder={setPlaceholderModal}
          />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications onOpenPlaceholder={setPlaceholderModal} />
          <Contact onOpenPlaceholder={setPlaceholderModal} />
        </main>

        <Footer />
      </div>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <PlaceholderModal
        modalState={placeholderModal}
        onClose={() => setPlaceholderModal(null)}
      />
    </>
  );
}
