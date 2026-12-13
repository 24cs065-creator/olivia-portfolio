import React from 'react';
import { Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function ResumeBanner({ onPreviewPdf }) {
  const [ref, visible] = useReveal();

  return (
    <section
      id="resume"
      ref={ref}
      className={`section-block reveal ${visible ? 'reveal--visible' : ''}`}
    >
      <div className="container">
        <div className="resume-editorial-band">
          <div className="resume-copy">
            <div className="resume-eyebrow">
              <FileText size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>07 · Curriculum Vitae</span>
            </div>
            <h2 className="resume-title">Complete Academic &amp; Technical Resume</h2>
            <p className="resume-desc">
              Access the complete single-page PDF document detailing education, experience at
              Saiket Systems, technical skills, projects, and verified certifications.
            </p>
          </div>

          <div className="resume-actions">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-primary btn-large"
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() =>
                onPreviewPdf({
                  title: 'Evangeline Olivia S. — Resume',
                  subtitle: 'Curriculum Vitae (PDF)',
                  fileUrl: PROFILE.resumeUrl,
                  fileName: PROFILE.resumeFileName,
                })
              }
            >
              <Eye size={15} strokeWidth={1.5} aria-hidden="true" />
              <span>Preview PDF</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
