import React from 'react';
import { Award } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="achievements"
      ref={ref}
      className={`section-block section-block--tinted reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="06"
          eyebrow="Honors & Participation"
          title="Achievements"
          subtitle="Leadership and technical presentation milestones."
        />

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item) => (
            <article key={item.title} className="achievement-card">
              <div className="achievement-top">
                <span className="achievement-roman">{item.index}</span>
                <span className="achievement-date">{item.date}</span>
              </div>
              <div className="achievement-icon-row">
                <Award size={18} strokeWidth={1.4} aria-hidden="true" />
                <h3 className="achievement-title">{item.title}</h3>
              </div>
              <p className="achievement-context">{item.context}</p>
              <p className="achievement-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
