import React from 'react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function About() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section-block reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="01"
          eyebrow="Profile & Education"
          title="About Me"
          subtitle="Academic foundation in computer science paired with practical front-end craft."
        />

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">{PROFILE.aboutLead}</p>
            <p className="about-body">{PROFILE.aboutBody}</p>

            <div className="about-highlight-card">
              <span className="highlight-kicker">Undergraduate CGPA</span>
              <div className="highlight-metric">8.5 / 10</div>
              <p className="highlight-caption">
                B.E. Computer Science and Engineering · KPR Institute of Engineering and Technology
                (Expected 2028)
              </p>
            </div>
          </div>

          <div className="education-ledger" aria-label="Educational Background">
            <div className="ledger-heading">Academic Record</div>
            {EDUCATION.map((item) => (
              <article
                key={item.degree}
                className={`education-row ${item.featured ? 'education-row--featured' : ''}`}
              >
                <div className="education-row-top">
                  <span className="education-period">{item.period}</span>
                  <span className="education-metric">{item.metric}</span>
                </div>
                <h3 className="education-degree">{item.degree}</h3>
                <p className="education-institution">{item.institution}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
