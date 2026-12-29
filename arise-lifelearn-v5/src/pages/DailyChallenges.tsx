import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import { getCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';
import { PASS_SCORE } from '../lib/progress';

export default function DailyChallenges() {
  const { todaysChallenge, stats } = useProgress();

  return (
    <div className="container-narrow">
      <PageHeader title="Daily challenges" subtitle="One lesson a day. Pass its quiz to complete today's challenge." />

      {!todaysChallenge ? (
        <div className="empty-state">No challenge is available yet.</div>
      ) : (
        <div className="card">
          <span className="badge badge-beginner">Today</span>
          <h2 className="challenge-title">{todaysChallenge.title}</h2>
          <p className="muted-small">{getCategory(todaysChallenge.categoryId)?.title} · {todaysChallenge.minutes} min</p>
          <p style={{ marginTop: 10 }}>
            Read the lesson and pass its quiz with at least {PASS_SCORE}%. Passing the quiz completes today's challenge automatically.
          </p>

          {stats.challengeCompletedToday ? (
            <Notice type="success">You completed today's challenge. Come back tomorrow for a new one.</Notice>
          ) : (
            <Link to={`/learn/${todaysChallenge.categoryId}/${todaysChallenge.id}`} className="btn btn-primary" style={{ marginTop: 14 }}>
              Start challenge
            </Link>
          )}
        </div>
      )}

      <div className="section grid grid-3">
        <div className="stat-card">
          <span className="stat-label">Challenges completed</span>
          <strong className="stat-value">{stats.challengesCompleted}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Current streak</span>
          <strong className="stat-value">{stats.streak} {stats.streak === 1 ? 'day' : 'days'}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Today</span>
          <strong className="stat-value">{stats.challengeCompletedToday ? 'Done' : 'Not yet'}</strong>
        </div>
      </div>
    </div>
  );
}
