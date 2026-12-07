import { Award, Code2, GraduationCap, MapPin } from 'lucide-react';
import { ABOUT_STATS, PERSONAL_INFO } from '../data/portfolioData';

const STAT_ICONS = {
  cgpa: Award,
  grad: GraduationCap,
  projects: Code2,
};

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Engineering reliable software with <span className="gradient-text">Java &amp; clean architecture</span>
          </h2>
          <p className="section-subtitle">
            {PERSONAL_INFO.fullName} &mdash; {PERSONAL_INFO.roleSummary}
          </p>
        </div>

        <div className="about-grid">
          <article className="glass-card about-card">
            <p className="about-card__lead">
              I am a Computer Science and Engineering undergraduate at {PERSONAL_INFO.college} with a strong focus on Java development and backend engineering.
            </p>
            <p className="about-card__text">
              My core technical foundation is built around Object-Oriented Programming, Core and Advanced Java, JDBC, Servlets, Hibernate, Spring Boot, and RESTful API design. I enjoy structuring clean data models and integrating relational databases like MySQL and PostgreSQL to power dependable, database-driven applications.
            </p>
            <p className="about-card__text">
              Beyond writing backend logic, I actively practice Data Structures and Algorithms, study core computer science fundamentals including DBMS, Operating Systems, and Computer Networks, and build full-stack projects with React.js and modern web technologies. I approach every problem with curiosity, discipline, and a continuous learning mindset.
            </p>

            <div className="about-meta-list">
              <span className="about-meta-item">
                <GraduationCap size={17} aria-hidden="true" />
                <span>{PERSONAL_INFO.college}</span>
              </span>
              <span className="about-meta-item">
                <MapPin size={17} aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </span>
            </div>
          </article>

          <div className="stats-stack">
            {ABOUT_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.id] || Code2;
              return (
                <div key={stat.id} className="glass-card glass-card--interactive stat-card">
                  <div className="stat-card__top">
                    <div className="stat-card__icon">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <span className="stat-card__value">{stat.value}</span>
                  </div>
                  <p className="stat-card__label">{stat.label}</p>
                  <p className="stat-card__sub">{stat.sublabel}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
