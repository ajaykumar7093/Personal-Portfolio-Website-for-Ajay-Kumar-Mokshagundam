import { ExternalLink, FolderGit2, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectIllustration from './ProjectIllustration';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">
            Practical systems built with <span className="gradient-text">clean code &amp; databases</span>
          </h2>
          <p className="section-subtitle">
            Selected backend, full-stack, and database-driven software engineering projects.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="glass-card glass-card--interactive project-card">
              <div className="project-card__visual">
                <ProjectIllustration type={project.illustrationType} />
                <span className="project-card__category">{project.category}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                <div className="project-card__tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary btn--sm"
                    >
                      <Github size={15} aria-hidden="true" />
                      <span>View on GitHub</span>
                    </a>
                  ) : (
                    <span className="project-status-note">
                      <FolderGit2 size={15} aria-hidden="true" />
                      <span>Repository link coming soon</span>
                    </span>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--ghost btn--sm"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
