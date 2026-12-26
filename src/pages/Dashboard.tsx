import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { allCategories, allLessons, getCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';

export default function Dashboard() {
  const { user } = useAuth();
  const { progress, stats, todaysChallenge } = useProgress();
  const isNewUser = stats.completedLessons === 0 && stats.quizzesAttempted === 0;

  const recommended = allLessons
    .filter((l) => !progress.completedLessons.includes(l.id))
    .slice(0, 3);

  return (
    <div className="container-narrow">
      <PageHeader title={`Welcome${user ? `, ${user.name}` : ''}`} subtitle="Your real learning progress, updated as you learn." />

      {isNewUser && (
        <div className="welcome-banner">
          <div>
            <h2>Start your first lesson!</h2>
            <p>Pick a category, read one lesson, pass its short quiz and mark it complete.</p>
          </div>
          <Link to="/learn" className="btn btn-primary">Go to Learn</Link>
        </div>
      )}

      <div className="grid grid-4">
        <StatCard label="Life Skills Score" value={`${stats.lifeSkillsScore}/100`} hint="Based on your lessons, practice and quizzes" />
        <StatCard label="Lessons completed" value={`${stats.completedLessons}/${stats.totalLessons}`} />
        <StatCard label="Learning streak" value={stats.streak === 0 ? 'No streak yet' : `${stats.streak} day${stats.streak === 1 ? '' : 's'}`} />
        <StatCard label="Achievements" value={`${stats.earnedAchievements}/${stats.achievements.length}`} />
      </div>

      <div className="section grid grid-2">
        <div className="card">
          <h3>Today's daily challenge</h3>
          {todaysChallenge ? (
            <>
              <p>{todaysChallenge.title}</p>
              <p className="muted-small">
                {stats.challengeCompletedToday ? '✓ Completed today' : 'Pass its quiz to complete today\'s challenge.'}
              </p>
              <Link to={`/learn/${todaysChallenge.categoryId}/${todaysChallenge.id}`} className="btn btn-primary btn-small">
                {stats.challengeCompletedToday ? 'Review challenge' : 'Start challenge'}
              </Link>
            </>
          ) : (
            <p className="muted-small">No challenge available yet.</p>
          )}
        </div>

        <div className="card">
          <h3>Overall progress</h3>
          <ProgressBar value={stats.lifeSkillsScore} label="Life Skills Score" />
          <p className="muted-small">{stats.completedLessons} of {stats.totalLessons} lessons completed</p>
          <p style={{ marginTop: 12 }}><Link to="/progress">View full progress →</Link></p>
        </div>
      </div>

      <div className="section">
        <h2>Recommended lessons</h2>
        {recommended.length === 0 ? (
          <div className="empty-state">You have completed every available lesson. More are on the way.</div>
        ) : (
          <div className="grid grid-3">
            {recommended.map((lesson) => (
              <Link key={lesson.id} to={`/learn/${lesson.categoryId}/${lesson.id}`} className="card card-link">
                <span className="card-icon" aria-hidden="true">{getCategory(lesson.categoryId)?.icon}</span>
                <h3>{lesson.title}</h3>
                <div className="card-meta"><span>{getCategory(lesson.categoryId)?.title}</span><span>{lesson.minutes} min</span></div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="section">
        <h2>Categories</h2>
        <div className="grid grid-3">
          {allCategories.map((cat) => {
            const cp = stats.categoryProgress[cat.id];
            const has = (cp?.total ?? 0) > 0;
            return (
              <div key={cat.id} className="card">
                <h3>{cat.icon} {cat.title}</h3>
                {has ? (
                  <>
                    <ProgressBar value={cp.percent} label={cat.title} />
                    <p className="muted-small">{cp.completed} of {cp.total} lessons completed</p>
                    <Link to={`/learn/${cat.id}`} className="rec-link">Open category →</Link>
                  </>
                ) : (
                  <p className="muted-small">Lessons coming soon.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="section">
        <h2>Achievements</h2>
        <div className="grid grid-4">
          {stats.achievements.map((a) => (
            <div key={a.id} className="card" style={{ opacity: a.earned ? 1 : 0.55 }}>
              <span className="card-icon" aria-hidden="true">{a.earned ? '🏅' : '🔒'}</span>
              <h3>{a.title}</h3>
              <p>{a.earned ? 'Unlocked' : a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
