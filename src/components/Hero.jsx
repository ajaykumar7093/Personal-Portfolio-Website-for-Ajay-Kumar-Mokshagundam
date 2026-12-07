import { useEffect, useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';
import HeroVisual from './HeroVisual';

export default function Hero({ onOpenResume, onOpenPlaceholder }) {
  const roles = PERSONAL_INFO.typingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0].length);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const currentRole = roles[roleIndex];
    let delay = isDeleting ? 45 : 85;

    if (!isDeleting && charCount === currentRole.length) {
      delay = 1600;
    } else if (isDeleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((prev) => prev + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((prev) => prev - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, isDeleting, roleIndex, roles]);

  const typedRole = roles[roleIndex].slice(0, charCount);

  return (
    <section id="home" className="section hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.degree} &bull; Class of {PERSONAL_INFO.graduationYear}</span>
          </div>

          <h1 className="hero__title">
            Hi, I&apos;m <span className="gradient-text">Ajay Kumar</span>
          </h1>

          <div className="hero__typing-row">
            <span className="hero__typing-prefix">&gt;_</span>
            <span aria-hidden="true">
              {typedRole}
              <span className="typing-cursor" />
            </span>
            <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>
              {roles.join(', ')}
            </span>
          </div>

          <p className="hero__tagline">{PERSONAL_INFO.heroTagline}</p>
          <p className="hero__description">{PERSONAL_INFO.heroDescription}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>Explore My Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn--secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            {RESUME_CONFIG.isPlaceholder ? (
              <button type="button" className="btn btn--ghost" onClick={onOpenResume}>
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
            ) : (
              <a
                href={RESUME_CONFIG.url}
                download={RESUME_CONFIG.fileName}
                className="btn btn--ghost"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            )}
          </div>

          <div className="hero__social-row">
            <span className="hero__social-label">Connect:</span>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="Ajay Kumar GitHub Profile"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            {PERSONAL_INFO.linkedin.isPlaceholder ? (
              <button
                type="button"
                className="social-pill"
                onClick={() =>
                  onOpenPlaceholder({
                    title: 'LinkedIn Profile Placeholder',
                    description:
                      'A LinkedIn profile URL has not been added yet. Add your verified LinkedIn URL in src/data/portfolioData.js under PERSONAL_INFO.linkedin to activate this link.',
                    codeHint: "linkedin: { url: 'https://www.linkedin.com/in/your-handle', isPlaceholder: false }",
                  })
                }
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
                <span className="social-pill__tag">Placeholder</span>
              </button>
            ) : (
              <a
                href={PERSONAL_INFO.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
