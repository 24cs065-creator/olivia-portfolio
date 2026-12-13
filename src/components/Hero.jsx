import React from 'react';
import { ArrowDownRight, Download, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-eyebrow-row">
            <span className="hero-eyebrow">Editorial Portfolio · 2026</span>
            <span className="hero-location">
              <MapPin size={13} strokeWidth={1.5} aria-hidden="true" />
              {PROFILE.location}
            </span>
          </div>

          <h1 className="hero-title">{PROFILE.name}</h1>

          <p className="hero-role">{PROFILE.headline}</p>

          <p className="hero-intro">{PROFILE.intro}</p>

          <div className="hero-actions">
            <a href="#project" className="btn btn-primary">
              <span>Explore My Work</span>
              <ArrowDownRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-secondary"
            >
              <Download size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-ledger">
            <div className="hero-ledger-item">
              <span className="ledger-label">Institution</span>
              <span className="ledger-value">KPR Institute of Engineering and Technology</span>
            </div>
            <div className="hero-ledger-item">
              <span className="ledger-label">Academic Standing</span>
              <span className="ledger-value">CGPA 8.5 / 10 · Expected 2028</span>
            </div>
          </div>
        </div>

        <div className="hero-portrait-column">
          <figure className="portrait-frame">
            <div className="portrait-matte">
              <img
                src={PROFILE.photoUrl}
                alt="Portrait of Evangeline Olivia S."
                className="portrait-image"
              />
            </div>
            <figcaption className="portrait-caption">
              <span>PLATE 01</span>
              <span>Evangeline Olivia S.</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
