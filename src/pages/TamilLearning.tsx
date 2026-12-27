import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import SearchBar from '../components/SearchBar';
import { kurals } from '../content/thirukkural';
import { useProgress } from '../progress/ProgressContext';

export default function TamilLearning() {
  const { progress, stats, todaysKural, markKuralRead } = useProgress();
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return kurals;
    return kurals.filter(
      (k) =>
        String(k.number) === q ||
        k.chapterName.toLowerCase().includes(q) ||
        k.english.toLowerCase().includes(q) ||
        k.tamil.includes(query.trim()),
    );
  }, [query]);

  const handleReadToday = () => {
    if (!todaysKural) return;
    const result = markKuralRead(todaysKural, 'daily');
    setMessage(
      result.ok
        ? { type: 'success', text: "Today's Kural is marked as read. Your Kural streak continues." }
        : { type: 'error', text: result.reason ?? 'Could not save.' },
    );
  };

  return (
    <div className="container-narrow">
      <p className="breadcrumb"><Link to="/education">← Education</Link></p>
      <PageHeader title="Tamil Learning" subtitle="Daily Thirukkural and reading practice." />

      {message && <Notice type={message.type}>{message.text}</Notice>}

      {kurals.length === 0 ? (
        <Notice type="info">
          The Thirukkural text has not been loaded yet. Add the verified file at data/thirukkural.json and run
          npm run import:kural. Until then, no Kural is shown, so nothing is made up.
        </Notice>
      ) : (
        <>
          {todaysKural && (
            <div className="card kural-daily">
              <div className="kural-meta">
                <span className="badge badge-advanced">Today's Thirukkural</span>
                <span className="muted-small">Kural {todaysKural.number} · {todaysKural.chapterName}</span>
              </div>
              <p className="kural-tamil">{todaysKural.tamil}</p>
              <p className="kural-english">{todaysKural.english}</p>
              {todaysKural.usage && <p className="muted-small"><strong>Use in life:</strong> {todaysKural.usage}</p>}

              <div className="kural-actions">
                {stats.kuralReadToday ? (
                  <span className="done-tag">✓ You have read today's Kural</span>
                ) : (
                  <button className="btn btn-primary" onClick={handleReadToday}>I Have Read Today's Thirukkural</button>
                )}
                <Link to={`/education/kural/${todaysKural.number}`} className="btn btn-secondary">Open details</Link>
              </div>
            </div>
          )}

          <div className="grid grid-3 section">
            <div className="stat-card">
              <span className="stat-label">Kural reading streak</span>
              <strong className="stat-value">{stats.kuralDailyStreak} {stats.kuralDailyStreak === 1 ? 'day' : 'days'}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Kurals read</span>
              <strong className="stat-value">{stats.kuralsRead}/{kurals.length}</strong>
            </div>
            <div className="stat-card">
              <span className="stat-label">Today</span>
              <strong className="stat-value">{stats.kuralReadToday ? 'Done' : 'Not yet'}</strong>
            </div>
          </div>

          <div className="section">
            <h2>Read more Kurals</h2>
            <p className="muted-small">Read as many as you like. Extra reading does not change your daily streak or XP.</p>
            <SearchBar value={query} onChange={setQuery} placeholder="Search by Kural number, chapter or English word…" />
            <div className="grid grid-3">
              {filtered.slice(0, 60).map((k) => {
                const read = progress.kuralReadIds.includes(String(k.number));
                return (
                  <Link key={k.number} to={`/education/kural/${k.number}`} className="card card-link kural-list-item">
                    <span className="muted-small">Kural {k.number} · {k.chapterName}</span>
                    <p className="kural-tamil-small">{k.tamil}</p>
                    <span className="muted-small">{read ? '✓ Read' : 'Not read yet'}</span>
                  </Link>
                );
              })}
            </div>
            {filtered.length === 0 && <div className="empty-state">No Kural matches your search.</div>}
            {filtered.length > 60 && <p className="muted-small">Showing the first 60 matches. Refine your search to see more.</p>}
          </div>
        </>
      )}
    </div>
  );
}
