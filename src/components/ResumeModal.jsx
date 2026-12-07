import { useEffect, useRef } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby="resume-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="portfolio-dialog__inner">
        <div className="portfolio-dialog__header">
          <h3 id="resume-dialog-title" className="portfolio-dialog__title">
            Resume PDF Placeholder
          </h3>
          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close resume dialog"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="portfolio-dialog__body">
          <p style={{ marginTop: 0 }}>
            <strong>{PERSONAL_INFO.fullName}</strong>&apos;s official PDF resume has not been uploaded yet.
          </p>
          <p>{RESUME_CONFIG.instructions}</p>
          <code className="portfolio-dialog__code">
            public/Ajay_Kumar_Mokshagundam_Resume.pdf
          </code>
        </div>

        <div className="portfolio-dialog__actions">
          <button type="button" className="btn btn--secondary btn--sm" onClick={onClose}>
            Close
          </button>
          <a
            href={RESUME_CONFIG.url}
            download={RESUME_CONFIG.fileName}
            className="btn btn--primary btn--sm"
            onClick={onClose}
          >
            <FileText size={15} aria-hidden="true" />
            <Download size={15} aria-hidden="true" />
            <span>Download Placeholder Info (.txt)</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}
