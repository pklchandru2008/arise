import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { submitLead } from '../lib/leadForm';
import { FREE_AUDIT_URL } from '../config';

type Status = { type: 'success' | 'error'; text: string } | null;

// Landing page. Hero design is ported from the original index.html (same classes, same CSS in landing.css).
export default function Home() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<Status>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = { name: name.trim(), email: email.trim(), phone: phone.trim() };

    if (!fields.name || !fields.email || !fields.phone) {
      setStatus({ type: 'error', text: 'Please fill in name, email and phone.' });
      return;
    }

    setSending(true);
    setStatus(null);

    submitLead(fields)
      .then(() => {
        setStatus({ type: 'success', text: "Thanks! You're on the list." });
        setName('');
        setEmail('');
        setPhone('');
      })
      .catch(() => setStatus({ type: 'error', text: 'Something went wrong. Please try again.' }))
      .finally(() => setSending(false));
  };

  return (
    <>
      {/* ===== HERO (from original landing page) ===== */}
      <section className="hero" id="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                <svg width="12" height="15" viewBox="0 0 12 15" aria-hidden="true">
                  <path d="M7 0L0 9h5l-1 6 7-9H6z" fill="#2a1700" />
                </svg>
                Practical skills for real life
              </span>

              <h1>
                Learn Skills for Life, <span className="accent">Not Just</span>{' '}
                <span className="accent">for Exams.</span>
              </h1>

              <p className="hero-lede">
                LifeLearn empowers you to learn, practice, and track essential everyday life skills through simple, practical micro-lessons.
              </p>

              <div className="hero-actions">
                <Link to="/signup" className="btn btn-primary">
                  Start Learning Free
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2 6h8M6 2l4 4-4 4" stroke="#fff" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
                <Link to="/learn" className="btn btn-secondary">Explore Skills</Link>
                <a href={FREE_AUDIT_URL} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                  Free audit for ₹1
                </a>
              </div>

              <div className="micro-strip">
                <span className="item"><i className="check" />Learn</span>
                <span className="dot">•</span>
                <span className="item"><i className="check" />Practice</span>
                <span className="dot">•</span>
                <span className="item"><i className="check" />Verify</span>
                <span className="dot">•</span>
                <span className="item"><i className="check" />Track</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="mockup-glow" aria-hidden="true" />
              <div className="mockup-card">
                <div className="mockup-header">
                  <div>
                    <div className="mockup-label">Overall competency</div>
                    <div className="mockup-title">Life Skills Score</div>
                  </div>
                  <div className="meter">
                    <svg viewBox="0 0 64 64" aria-hidden="true">
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#e7eeff" strokeWidth="5" />
                      <circle cx="32" cy="32" r="28" fill="none" stroke="#0051d5" strokeWidth="5" strokeLinecap="round" strokeDasharray="137 176" />
                    </svg>
                    <div className="meter-value"><strong>78</strong><small>/ 100</small></div>
                  </div>
                </div>

                <div className="challenge">
                  <div className="challenge-top">
                    <span className="pill-peach">Today's Challenge</span>
                    <span className="time">◷ 10 mins</span>
                  </div>
                  <h4>Create Your First Monthly Budget</h4>
                  <p>Sort fixed vs flexible costs in under 10 minutes.</p>
                  <div className="progress"><span /></div>
                </div>

                <div className="rec-head">
                  <span className="rec-label">Recommended for you</span>
                  <Link className="rec-link" to="/learn">View All</Link>
                </div>

                <div className="rec-item">
                  <div className="rec-item-left">
                    <div className="rec-icon">💰</div>
                    <div>
                      <div className="rec-title">Emergency Fund Setup</div>
                      <div className="rec-meta">Finance • 8 min</div>
                    </div>
                  </div>
                  <span className="chev">›</span>
                </div>

                <div className="rec-item">
                  <div className="rec-item-left">
                    <div className="rec-icon">🔐</div>
                    <div>
                      <div className="rec-title">Identify Phishing Messages</div>
                      <div className="rec-meta">Cyber Safety • 5 min</div>
                    </div>
                  </div>
                  <span className="chev">›</span>
                </div>
              </div>

              <div className="float streak">🔥 7 Day Streak</div>
              <div className="float skill">+1 Skill Completed</div>
              <div className="float verified">✔ Level 2 Verified</div>
              <div className="float progress-pill">📈 78% Progress</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LEAD FORM (name, email, phone -> Google Sheets) ===== */}
      <section className="lead-section" id="signup">
        <div className="container-narrow">
          <h2 className="lead-title">Get early access</h2>
          <form className="lead-form" onSubmit={handleSubmit} noValidate>
            <input
              type="text"
              placeholder="Full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              placeholder="Email address"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Phone number"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <button type="submit" className="btn btn-primary" disabled={sending}>
              {sending ? 'Sending…' : 'Join'}
            </button>
            {status && (
              <div className={`form-status ${status.type}`} role="status" aria-live="polite">
                {status.text}
              </div>
            )}
          </form>
          <p className="lead-login">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </>
  );
}
