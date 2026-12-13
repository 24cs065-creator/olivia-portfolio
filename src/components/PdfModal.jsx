import React, { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

export function PdfModal({ doc, onClose }) {
  useEffect(() => {
    if (!doc) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="pdf-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div className="pdf-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="pdf-modal-header">
          <div>
            <h3 id="pdf-modal-title" className="pdf-modal-title">
              {doc.title}
            </h3>
            {doc.subtitle && <p className="pdf-modal-subtitle">{doc.subtitle}</p>}
          </div>

          <div className="pdf-modal-actions">
            <a
              href={doc.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="modal-action-link"
            >
              <ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={doc.fileUrl}
              download={doc.fileName}
              className="modal-action-link"
            >
              <Download size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
              aria-label="Close document preview"
            >
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <div className="pdf-modal-frame-wrap">
          <iframe
            src={`${doc.fileUrl}#view=FitH`}
            title={doc.title}
            className="pdf-modal-frame"
          />
        </div>
      </div>
    </div>
  );
}
