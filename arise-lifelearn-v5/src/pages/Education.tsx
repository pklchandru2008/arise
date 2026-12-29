import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import { KURAL_COUNT, kurals } from '../content/thirukkural';
import { useProgress } from '../progress/ProgressContext';

export default function Education() {
  const { stats } = useProgress();
  const kuralPercent = kurals.length > 0 ? Math.round((stats.kuralsRead / kurals.length) * 100) : 0;

  return (
    <div className="container-narrow">
      <PageHeader title="Education & Study Skills" subtitle="Choose a subject to start learning." />

      <div className="grid grid-3">
        <div className="card subject-card">
          <span className="card-icon" aria-hidden="true">📜</span>
          <span className="badge badge-beginner">Available</span>
          <h3>Tamil Learning</h3>
          <p>Daily Thirukkural, grammar and vocabulary.</p>
          <ProgressBar value={kuralPercent} label="Thirukkural read" />
          <p className="muted-small">
            {kurals.length > 0
              ? `${stats.kuralsRead} read · ${kurals.length} of ${KURAL_COUNT} Kurals loaded`
              : `Thirukkural text not loaded yet (0 of ${KURAL_COUNT})`}
          </p>
          <Link to="/education/tamil" className="btn btn-primary btn-block">Continue Learning</Link>
        </div>

        <div className="card subject-card">
          <span className="card-icon" aria-hidden="true">🔤</span>
          <span className="badge badge-intermediate">Coming soon</span>
          <h3>English Learning</h3>
          <p>Grammar, vocabulary and speaking practice.</p>
          <ProgressBar value={0} label="English progress" />
          <p className="muted-small">0 lessons completed</p>
          <button className="btn btn-secondary btn-block" disabled>Lessons coming soon</button>
        </div>

        <div className="card subject-card">
          <span className="card-icon" aria-hidden="true">➗</span>
          <span className="badge badge-intermediate">Coming soon</span>
          <h3>Mathematics Learning</h3>
          <p>Shortcuts, tricks and practice problems.</p>
          <ProgressBar value={0} label="Mathematics progress" />
          <p className="muted-small">0 lessons completed</p>
          <button className="btn btn-secondary btn-block" disabled>Lessons coming soon</button>
        </div>
      </div>
    </div>
  );
}
