import React from 'react';
import { EXPERIENCE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className={`section-block section-block--tinted reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="02"
          eyebrow="Professional Practice"
          title="Experience"
          subtitle="Applying front-end engineering fundamentals in a real project environment."
        />

        <div className="experience-list">
          {EXPERIENCE.map((item) => (
            <article key={`${item.organization}-${item.period}`} className="experience-card">
              <div className="experience-meta">
                <span className="experience-period">{item.period}</span>
                <span className="experience-org">{item.organization}</span>
              </div>

              <div className="experience-content">
                <h3 className="experience-role">{item.role}</h3>
                <ul className="editorial-list">
                  {item.responsibilities.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {item.stack.map((tech) => (
                    <span key={tech} className="tag-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
