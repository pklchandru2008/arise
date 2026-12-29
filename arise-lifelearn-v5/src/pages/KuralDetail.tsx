import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import { getKural, kurals } from '../content/thirukkural';
import { useProgress } from '../progress/ProgressContext';

export default function KuralDetail() {
  const { kuralNumber } = useParams();
  const number = Number(kuralNumber);
  const kural = getKural(number);
  const { progress, todaysKural, markKuralRead } = useProgress();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  if (!kural) {
    return (
      <div className="container-narrow">
        <div className="empty-state">
          Kural not found. <Link to="/education/tamil">Back to Tamil Learning</Link>
        </div>
      </div>
    );
  }

  const isRead = progress.kuralReadIds.includes(String(kural.number));
  const isToday = todaysKural?.number === kural.number;
  const prev = kural.number > 1 ? getKural(kural.number - 1) : undefined;
  const next = kural.number < kurals.length ? getKural(kural.number + 1) : undefined;

  const handleMarkRead = () => {
    const result = markKuralRead(kural, isToday ? 'daily' : 'extra');
    setMessage(
      result.ok
        ? { type: 'success', text: isToday ? "Today's Kural is marked as read." : 'Marked as read.' }
        : { type: 'error', text: result.reason ?? 'Could not save.' },
    );
  };

  return (
    <div className="container-narrow lesson-page">
      <p className="breadcrumb"><Link to="/education/tamil">← Tamil Learning</Link></p>
      <PageHeader title={`Kural ${kural.number}`} subtitle={`${kural.section} · ${kural.chapterName}`} />

      {message && <Notice type={message.type}>{message.text}</Notice>}

      {kural.verified === false && (
        <Notice type="info">Draft text. The Tamil wording and explanations are not yet checked against a verified source.</Notice>
      )}

      <section className="lesson-section">
        <h2>Thirukkural</h2>
        <p className="kural-tamil">{kural.tamil}</p>
      </section>

      {kural.wordMeanings && kural.wordMeanings.length > 0 && (
        <section className="lesson-section">
          <h2>Word meanings</h2>
          <ul>{kural.wordMeanings.map((w) => <li key={w.word}><strong>{w.word}</strong> – {w.meaning}</li>)}</ul>
        </section>
      )}

      {kural.simpleTamil && (
        <section className="lesson-section">
          <h2>Simple explanation</h2>
          <p>{kural.simpleTamil}</p>
        </section>
      )}

      <section className="lesson-section">
        <h2>English translation</h2>
        <p className="kural-english">{kural.english}</p>
      </section>

      {kural.usage && (
        <section className="lesson-section">
          <h2>Use in daily life</h2>
          <p>{kural.usage}</p>
        </section>
      )}

      {kural.example && (
        <section className="lesson-section">
          <h2>Real-life example</h2>
          <p>{kural.example}</p>
        </section>
      )}

      <section className="lesson-section">
        {isRead ? (
          <span className="done-tag">✓ You have read this Kural</span>
        ) : (
          <button className="btn btn-primary" onClick={handleMarkRead}>
            {isToday ? "I Have Read Today's Thirukkural" : 'Mark as read'}
          </button>
        )}
      </section>

      <nav className="lesson-nav" aria-label="Kural navigation">
        {prev ? <Link to={`/education/kural/${prev.number}`} className="btn btn-secondary">← Kural {prev.number}</Link> : <span />}
        {next ? <Link to={`/education/kural/${next.number}`} className="btn btn-primary">Kural {next.number} →</Link> : <span />}
      </nav>
    </div>
  );
}
