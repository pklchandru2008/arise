import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { allCategories, allLessons, getCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';
import { PASS_SCORE } from '../lib/progress';

export default function Progress() {
  const { progress, stats } = useProgress();
  const hasActivity = stats.completedLessons > 0 || stats.quizzesAttempted > 0 || progress.practiceDone.length > 0;

  return (
    <div className="container-narrow">
      <PageHeader title="Progress" subtitle="Calculated from your real activity." />

      <div className="grid grid-3">
        <StatCard label="Life Skills Score" value={`${stats.lifeSkillsScore}/100`} />
        <StatCard label="Lessons completed" value={`${stats.completedLessons}/${stats.totalLessons}`} />
        <StatCard label="Quizzes taken" value={`${stats.quizzesAttempted}/${allLessons.length}`} />
      </div>

      <div className="card section">
        <h2>How your score is calculated</h2>
        <ul>
          <li>Lessons completed: <strong>{stats.lessonPercent}%</strong> (one third of your score)</li>
          <li>Practice tasks done: <strong>{stats.practicePercent}%</strong> (one third)</li>
          <li>Quiz results: <strong>{stats.quizPercent}%</strong>, the average best score across all lessons, with untaken quizzes counted as 0 (one third)</li>
        </ul>
        <p className="muted-small">A lesson counts as completed once you pass its quiz with {PASS_SCORE}% or more and mark it complete.</p>
      </div>

      {!hasActivity && (
        <div className="welcome-banner section">
          <div>
            <h2>Start your first lesson!</h2>
            <p>Your progress will appear here once you complete lessons, quizzes or practice tasks.</p>
          </div>
          <Link to="/learn" className="btn btn-primary">Go to Learn</Link>
        </div>
      )}

      <div className="section">
        <h2>By category</h2>
        <div className="form-stack">
          {allCategories.map((cat) => {
            const cp = stats.categoryProgress[cat.id];
            const has = (cp?.total ?? 0) > 0;
            return (
              <div key={cat.id} className="card">
                <h3>{cat.icon} {getCategory(cat.id)?.title}</h3>
                {has ? (
                  <>
                    <ProgressBar value={cp.percent} label={cat.title} />
                    <p className="muted-small">{cp.completed} of {cp.total} lessons completed</p>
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
        <div className="grid grid-2">
          {stats.achievements.map((a) => (
            <div key={a.id} className="card" style={{ opacity: a.earned ? 1 : 0.55 }}>
              <h3>{a.earned ? '🏅' : '🔒'} {a.title}</h3>
              <p>{a.earned ? 'Unlocked' : a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
