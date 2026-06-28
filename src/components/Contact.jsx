import { useState } from 'react';
import { sendContactMessage } from '../utils/api';
import { profile } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import './Contact.css';

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const revealRef = useReveal();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');
    setFieldErrors({});

    try {
      await sendContactMessage(form);
      setStatus('success');
      setForm(initialForm);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again.');

      const fe = {};
      (err.fieldErrors || []).forEach((f) => {
        fe[f.field] = f.message;
      });
      setFieldErrors(fe);
    }
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <div className="contact__grid-outer reveal" ref={revealRef}>
          <div className="about__label-col">
            <p className="eyebrow">06 · Contact</p>
          </div>

          <div className="contact__content">
            <h2 className="contact__heading">
              Let's <span className="gradient-text">work together</span>
            </h2>
            <p className="contact__intro">
              Have a role, a project, or just a question? Send a message — it goes straight to my
              inbox.
            </p>

            <div className="contact__grid">
              <form className="contact__form glass-panel" onSubmit={handleSubmit}>
                <div className="form__row">
                  <label htmlFor="name" className="form__label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    placeholder="Jane Doe"
                    className="form__input"
                    disabled={status === 'sending'}
                  />
                  {fieldErrors.name && <p className="form__error">{fieldErrors.name}</p>}
                </div>

                <div className="form__row">
                  <label htmlFor="email" className="form__label">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="jane@example.com"
                    className="form__input"
                    disabled={status === 'sending'}
                  />
                  {fieldErrors.email && <p className="form__error">{fieldErrors.email}</p>}
                </div>

                <div className="form__row">
                  <label htmlFor="subject" className="form__label">
                    Subject <span className="text-dim">(optional)</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    maxLength={150}
                    placeholder="Quick question about..."
                    className="form__input"
                    disabled={status === 'sending'}
                  />
                  {fieldErrors.subject && <p className="form__error">{fieldErrors.subject}</p>}
                </div>

                <div className="form__row">
                  <label htmlFor="message" className="form__label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={6}
                    placeholder="Tell me a bit about what you have in mind..."
                    className="form__input form__textarea"
                    disabled={status === 'sending'}
                  />
                  {fieldErrors.message && <p className="form__error">{fieldErrors.message}</p>}
                </div>

                <button type="submit" className="btn btn--primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                </button>

                {status === 'success' && (
                  <p className="form__status form__status--success" role="status">
                    Message sent. I'll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="form__status form__status--error" role="alert">
                    {errorMsg}
                  </p>
                )}
              </form>

              <div className="contact__sidebar">
                <div className="contact__sidebar-card glass-panel">
                  <p className="contact__sidebar-label">Direct contact</p>
                  <a href={`mailto:${profile.email}`} className="contact__sidebar-link">
                    {profile.email}
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__sidebar-link"
                  >
                    GitHub
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__sidebar-link"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
