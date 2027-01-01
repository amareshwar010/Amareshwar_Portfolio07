import { useState } from 'react';
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMsg = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMsg}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: 'Opening your email client with your message ready to send.',
    });
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-box reveal">
          <div className="contact-orbit orbit-c1" aria-hidden="true" />
          <div className="contact-orbit orbit-c2" aria-hidden="true" />

          <div className="contact-grid">
            <div className="contact-info-col">
              <div className="section-heading compact">
                <div>
                  <p>CONTACT</p>
                </div>
              </div>

              <h2>
                Let's build something <em>useful.</em>
              </h2>
              <p className="contact-lead">
                I'm looking for an entry-level Java Full Stack or Software
                Development opportunity where I can contribute, learn, and grow
                through real-world work.
              </p>

              <div className="contact-actions">
                <a className="gradient-btn" href={`mailto:${profile.email}`}>
                  Send an Email <Mail size={16} />
                </a>
                <a
                  className="outline-btn"
                  href={profile.resumePath}
                  download="Amareshwar_Resume.pdf"
                >
                  Download Resume <Download size={16} />
                </a>
              </div>

              <div className="contact-list">
                <a href={`mailto:${profile.email}`}>
                  <small>EMAIL</small>
                  <strong>{profile.email}</strong>
                  <ArrowUpRight size={15} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  <small>
                    <Linkedin size={12} /> LINKEDIN
                  </small>
                  <strong>amareshwars007</strong>
                  <ArrowUpRight size={15} />
                </a>
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  <small>
                    <Github size={12} /> GITHUB
                  </small>
                  <strong>amareshwar010</strong>
                  <ArrowUpRight size={15} />
                </a>
                <a href={`tel:${profile.phoneHref}`}>
                  <small>
                    <Phone size={12} /> PHONE
                  </small>
                  <strong>{profile.phone}</strong>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <h3>Send a Quick Message</h3>
              <label htmlFor="contact-name">
                Your Name
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Recruiter / Hiring Manager"
                  value={form.name}
                  onChange={handleChange}
                />
              </label>

              <label htmlFor="contact-email">
                Email Address
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </label>

              <label htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about the role or project..."
                  value={form.message}
                  onChange={handleChange}
                />
              </label>

              {status.text && (
                <p className={`form-status ${status.type}`} role="status">
                  {status.text}
                </p>
              )}

              <button type="submit" className="gradient-btn form-submit">
                Send Message <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
