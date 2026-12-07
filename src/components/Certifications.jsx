import { Award, ExternalLink, Link2 } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export default function Certifications({ onOpenPlaceholder }) {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Certifications</span>
          <h2 className="section-title">
            Continuous <span className="gradient-text">Learning &amp; Credentials</span>
          </h2>
          <p className="section-subtitle">
            Focused training and certifications across Java development, cloud fundamentals, and enterprise platforms.
          </p>
        </div>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.id} className="glass-card glass-card--interactive cert-card">
              <div className="cert-card__badge">
                <Award size={22} aria-hidden="true" />
              </div>

              <div className="cert-card__content">
                <h3 className="cert-card__title">{cert.title}</h3>
                <p className="cert-card__issuer">Issued by {cert.issuer}</p>

                {cert.credentialUrl && !cert.isPlaceholder ? (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--ghost btn--sm"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="cert-placeholder-btn"
                    onClick={() =>
                      onOpenPlaceholder({
                        title: `${cert.title} — Credential Link Placeholder`,
                        description:
                          'The verification URL for this certificate has not been attached yet. Add your verified credential URL in src/data/portfolioData.js under CERTIFICATIONS.',
                        codeHint: `id: '${cert.id}', credentialUrl: 'https://...', isPlaceholder: false`,
                      })
                    }
                  >
                    <Link2 size={14} aria-hidden="true" />
                    <span>Certificate Link (Placeholder)</span>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
