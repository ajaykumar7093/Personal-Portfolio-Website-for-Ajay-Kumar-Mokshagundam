import { useEffect, useRef } from 'react';
import { Info, X } from 'lucide-react';

export default function PlaceholderModal({ modalState, onClose }) {
  const dialogRef = useRef(null);
  const isOpen = Boolean(modalState);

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
      aria-labelledby="placeholder-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
    >
      <div className="portfolio-dialog__inner">
        <div className="portfolio-dialog__header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Info size={20} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} aria-hidden="true" />
            <h3 id="placeholder-dialog-title" className="portfolio-dialog__title">
              {modalState?.title || 'Placeholder Notice'}
            </h3>
          </div>
          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close dialog"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="portfolio-dialog__body">
          <p style={{ margin: 0 }}>{modalState?.description}</p>
          {modalState?.codeHint && (
            <code className="portfolio-dialog__code">{modalState.codeHint}</code>
          )}
        </div>

        <div className="portfolio-dialog__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={onClose}>
            Got it
          </button>
        </div>
      </div>
    </dialog>
  );
}
