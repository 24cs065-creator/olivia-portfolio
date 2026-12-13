import React from 'react';

export function SectionHeader({ number, eyebrow, title, subtitle }) {
  return (
    <header className="section-header">
      <div className="section-header-meta">
        <span className="section-number">{number}</span>
        <span className="section-divider-dot" aria-hidden="true" />
        <span className="section-eyebrow">{eyebrow}</span>
      </div>
      <div className="section-header-main">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
    </header>
  );
}
