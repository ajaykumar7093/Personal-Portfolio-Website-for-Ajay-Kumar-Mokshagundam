import { useState } from 'react';
import { Code2, Cpu, Database, Layout, Server, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import TechIcon from './TechIcon';

const CATEGORY_ICONS = {
  languages: Code2,
  backend: Server,
  frontend: Layout,
  databases: Database,
  tools: Wrench,
  concepts: Cpu,
};

const FILTER_OPTIONS = ['All', 'Backend', 'Frontend', 'Databases', 'Tools & CS Core'];

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleCategories =
    activeFilter === 'All'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.filterGroup === activeFilter);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Technical Skills</span>
          <h2 className="section-title">
            A focused stack for <span className="gradient-text">backend &amp; full-stack engineering</span>
          </h2>
          <p className="section-subtitle">
            Core Java, enterprise backend frameworks, relational databases, and computer science fundamentals.
          </p>
        </div>

        <div className="skills-filter-bar" role="group" aria-label="Filter skills by domain">
          {FILTER_OPTIONS.map((filter) => (
            <button
              key={filter}
              type="button"
              className="filter-pill"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {visibleCategories.map((category) => {
            const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
            return (
              <article key={category.id} className="glass-card glass-card--interactive skill-category-card">
                <div className="skill-category__header">
                  <div className="skill-category__icon">
                    <CategoryIcon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="skill-category__title">{category.title}</h3>
                    <span className="skill-category__count">
                      {category.items.length} {category.items.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                </div>

                <div className="skill-chips">
                  {category.items.map((skill) => (
                    <div key={skill.name} className="skill-chip">
                      <TechIcon iconKey={skill.iconKey} />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
