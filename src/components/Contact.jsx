import React from 'react';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Contact() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="contact"
      ref={ref}
      className={`section-block section-block--tinted reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="08"
          eyebrow="Correspondence"
          title="Contact"
          subtitle="Open to internships, front-end development opportunities, and technical collaborations."
        />

        <div className="contact-grid">
          <a href={`mailto:${PROFILE.email}`} className="contact-card">
            <div className="contact-card-top">
              <Mail size={18} strokeWidth={1.4} aria-hidden="true" />
              <ArrowUpRight size={16} strokeWidth={1.4} className="contact-arrow" aria-hidden="true" />
            </div>
            <span className="contact-label">Email</span>
            <span className="contact-value">{PROFILE.email}</span>
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="contact-card-top">
              <span className="contact-monogram" aria-hidden="true">
                in
              </span>
              <ArrowUpRight size={16} strokeWidth={1.4} className="contact-arrow" aria-hidden="true" />
            </div>
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">{PROFILE.linkedinHandle}</span>
          </a>

          <div className="contact-card contact-card--static">
            <div className="contact-card-top">
              <MapPin size={18} strokeWidth={1.4} aria-hidden="true" />
            </div>
            <span className="contact-label">Location</span>
            <span className="contact-value">{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
