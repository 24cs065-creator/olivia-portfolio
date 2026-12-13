import React from 'react';
import { FEATURED_PROJECT } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function FeaturedProject() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="project"
      ref={ref}
      className={`section-block section-block--tinted reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="04"
          eyebrow="Featured Project"
          title="Selected Work"
          subtitle="A personal project focused on real-time safety assistance and location awareness."
        />

        <article className="project-spread">
          <div className="project-editorial-col">
            <span className="project-eyebrow">{FEATURED_PROJECT.eyebrow}</span>
            <h3 className="project-title">{FEATURED_PROJECT.title}</h3>
            <p className="project-summary">{FEATURED_PROJECT.summary}</p>

            <div className="project-stack-block">
              <span className="stack-label">Built With</span>
              <div className="tag-row">
                {FEATURED_PROJECT.stack.map((tech) => (
                  <span key={tech} className="tag-pill tag-pill--dark">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="project-details-col">
            <div className="project-capabilities-heading">Core Capabilities</div>
            <div className="capabilities-list">
              {FEATURED_PROJECT.capabilities.map((cap, idx) => (
                <div key={cap.label} className="capability-item">
                  <span className="capability-index">0{idx + 1}</span>
                  <div>
                    <h4 className="capability-title">{cap.label}</h4>
                    <p className="capability-detail">{cap.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
