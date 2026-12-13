import React from 'react';
import { ExternalLink, Eye } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import { SectionHeader } from './SectionHeader';

export function Certifications({ onPreviewPdf }) {
  const [ref, visible] = useReveal();

  return (
    <section
      id="certifications"
      ref={ref}
      className={`section-block reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <SectionHeader
          number="05"
          eyebrow="Verified Credentials"
          title="Certifications"
          subtitle="Official completion records across cloud fundamentals, Java programming, analytics, information retrieval, and cyber security."
        />

        <div className="cert-grid">
          {CERTIFICATIONS.map((cert, index) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-card-top">
                <span className="cert-number">0{index + 1}</span>
                <span className="cert-badge">{cert.badge}</span>
              </div>

              <div className="cert-body">
                <p className="cert-issuer">{cert.issuer}</p>
                <h3 className="cert-title">{cert.title}</h3>
                <p className="cert-date">{cert.date}</p>
                <p className="cert-detail">{cert.detail}</p>
              </div>

              <div className="cert-actions">
                <a
                  href={cert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-link-primary"
                >
                  <span>View Certificate</span>
                  <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  className="cert-preview-btn"
                  onClick={() =>
                    onPreviewPdf({
                      title: cert.title,
                      subtitle: `${cert.issuer} · ${cert.date}`,
                      fileUrl: cert.fileUrl,
                      fileName: cert.fileName,
                    })
                  }
                >
                  <Eye size={14} strokeWidth={1.5} aria-hidden="true" />
                  <span>Preview</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
