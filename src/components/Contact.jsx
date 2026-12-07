import { useId, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG, PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3) {
    errors.subject = 'Please enter a brief subject (at least 3 characters).';
  }
  if (message.length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

export default function Contact({ onOpenPlaceholder }) {
  const formId = useId();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const isServiceConfigured = Boolean(CONTACT_CONFIG.endpoint || CONTACT_CONFIG.web3formsKey);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (status.type !== 'idle') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleCopyMessage = async () => {
    const formatted = [
      `To: ${PERSONAL_INFO.fullName}`,
      `From: ${formData.name.trim()} <${formData.email.trim()}>`,
      `Subject: ${formData.subject.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    if (!isServiceConfigured) {
      setStatus({
        type: 'warning',
        message:
          'Your message passed validation, but email delivery is not configured yet. Set VITE_CONTACT_ENDPOINT (Formspree) or VITE_WEB3FORMS_KEY in .env to enable live submissions.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const payload = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        subject: formData.subject.trim(),
        message: formData.message.trim(),
      };

      let response;
      if (CONTACT_CONFIG.endpoint) {
        response = await fetch(CONTACT_CONFIG.endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: CONTACT_CONFIG.web3formsKey,
            ...payload,
          }),
        });
      }

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setFormData(INITIAL_FORM);
      setErrors({});
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been delivered successfully.',
      });
    } catch {
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please verify your network connection or try again later.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">
            Let&apos;s Build Something <span className="gradient-text">Amazing Together</span>
          </h2>
          <p className="section-subtitle">
            Open to Java Developer, Backend Developer, and Software Engineer fresher opportunities and collaborations.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="glass-card contact-info-card">
            <h3 className="contact-info__title">Get in Touch</h3>
            <p className="contact-info__text">
              Whether you&apos;re recruiting for entry-level Java / Software Engineering roles or want to discuss backend architecture and projects, feel free to reach out.
            </p>

            <div className="contact-channel-list">
              {PERSONAL_INFO.email.isPlaceholder ? (
                <button
                  type="button"
                  className="contact-channel"
                  style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
                  onClick={() =>
                    onOpenPlaceholder({
                      title: 'Professional Email Placeholder',
                      description: PERSONAL_INFO.email.note,
                      codeHint: "email: { address: 'your.name@domain.com', isPlaceholder: false }",
                    })
                  }
                >
                  <span className="contact-channel__icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="contact-channel__label">Email (Placeholder)</span>
                    <span className="contact-channel__value">{PERSONAL_INFO.email.address}</span>
                  </span>
                </button>
              ) : (
                <a href={`mailto:${PERSONAL_INFO.email.address}`} className="contact-channel">
                  <span className="contact-channel__icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="contact-channel__label">Email</span>
                    <span className="contact-channel__value">{PERSONAL_INFO.email.address}</span>
                  </span>
                </a>
              )}

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel__icon">
                  <Github size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="contact-channel__label">GitHub</span>
                  <span className="contact-channel__value">github.com/{PERSONAL_INFO.githubHandle}</span>
                </span>
              </a>

              {PERSONAL_INFO.linkedin.isPlaceholder ? (
                <button
                  type="button"
                  className="contact-channel"
                  style={{ width: '100%', textAlign: 'left', cursor: 'pointer' }}
                  onClick={() =>
                    onOpenPlaceholder({
                      title: 'LinkedIn Profile Placeholder',
                      description: PERSONAL_INFO.linkedin.note,
                      codeHint: "linkedin: { url: 'https://www.linkedin.com/in/your-handle', isPlaceholder: false }",
                    })
                  }
                >
                  <span className="contact-channel__icon">
                    <Linkedin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="contact-channel__label">LinkedIn</span>
                    <span className="contact-channel__value">{PERSONAL_INFO.linkedin.displayLabel}</span>
                  </span>
                </button>
              ) : (
                <a
                  href={PERSONAL_INFO.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel"
                >
                  <span className="contact-channel__icon">
                    <Linkedin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="contact-channel__label">LinkedIn</span>
                    <span className="contact-channel__value">Connect on LinkedIn</span>
                  </span>
                </a>
              )}

              <div className="contact-channel">
                <span className="contact-channel__icon">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span>
                  <span className="contact-channel__label">Location</span>
                  <span className="contact-channel__value">{PERSONAL_INFO.location}</span>
                </span>
              </div>
            </div>
          </aside>

          <div className="glass-card contact-form-card">
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor={`${formId}-name`} className="form-label">
                    Name
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-err` : undefined}
                    required
                  />
                  {errors.name && (
                    <span id={`${formId}-name-err`} className="form-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor={`${formId}-email`} className="form-label">
                    Email
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-err` : undefined}
                    required
                  />
                  {errors.email && (
                    <span id={`${formId}-email-err`} className="form-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor={`${formId}-subject`} className="form-label">
                  Subject
                </label>
                <input
                  id={`${formId}-subject`}
                  name="subject"
                  type="text"
                  placeholder="Opportunity / Project Inquiry"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? `${formId}-subject-err` : undefined}
                  required
                />
                {errors.subject && (
                  <span id={`${formId}-subject-err`} className="form-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor={`${formId}-message`} className="form-label">
                  Message
                </label>
                <textarea
                  id={`${formId}-message`}
                  name="message"
                  placeholder="Tell me about the role, project, or collaboration..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? `${formId}-message-err` : undefined}
                  required
                />
                {errors.message && (
                  <span id={`${formId}-message-err`} className="form-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`form-banner form-banner--${status.type}`}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem' }}>
                    {status.type === 'success' ? (
                      <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                    ) : (
                      <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>

                  {status.type === 'warning' && (
                    <div>
                      <button
                        type="button"
                        className="btn btn--secondary btn--sm"
                        onClick={handleCopyMessage}
                      >
                        {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                        <span>{copied ? 'Copied Message' : 'Copy Formatted Message'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div>
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  <Send size={16} aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
