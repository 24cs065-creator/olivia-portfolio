import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-name">{PROFILE.name}</span>
          <span className="footer-meta">
            {PROFILE.headline} · {PROFILE.location}
          </span>
        </div>

        <div className="footer-right">
          <span className="footer-copy">© 2026 Evangeline Olivia S.</span>
          <a href="#top" className="footer-top-link">
            <span>Back to Top</span>
            <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
