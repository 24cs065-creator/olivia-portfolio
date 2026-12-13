import React from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section-block reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="03"
          eyebrow="Technical Capabilities"
          title="Technical Skills"
          subtitle="Verified programming languages, web technologies, databases, cloud APIs, and core computer science foundations."
        />

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <article key={group.category} className="skill-card">
              <div className="skill-card-head">
                <span className="skill-index">{group.index}</span>
                <h3 className="skill-category">{group.category}</h3>
              </div>
              <ul className="skill-items">
                {group.items.map((skill) => (
                  <li key={skill} className="skill-item">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
