import { Award, Building2 } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">
            Academic <span className="gradient-text">Foundation &amp; Milestones</span>
          </h2>
          <p className="section-subtitle">
            Consistent academic excellence across engineering, intermediate, and secondary education.
          </p>
        </div>

        <div className="timeline">
          {EDUCATION.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-item__dot" aria-hidden="true" />
              <div className="glass-card glass-card--interactive timeline-card">
                <div className="timeline-card__top">
                  <h3 className="timeline-card__degree">{item.degree}</h3>
                  <span className="timeline-card__period">{item.period}</span>
                </div>

                <p className="timeline-card__school">
                  <Building2 size={16} aria-hidden="true" />
                  <span>{item.institution}</span>
                </p>

                <span className="timeline-card__score">
                  <Award size={15} aria-hidden="true" />
                  <span>{item.score}</span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
