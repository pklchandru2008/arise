import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { achievements, categories, quizzes, stats } from '../data/mockData';

export default function Progress() {
  const takenQuizzes = quizzes.filter((q) => q.bestScore !== null);
  const avgQuiz = takenQuizzes.length
    ? Math.round(takenQuizzes.reduce((sum, q) => sum + (q.bestScore ?? 0), 0) / takenQuizzes.length)
    : 0;

  return (
    <div className="container-narrow">
      <PageHeader title="Progress" subtitle="Your learning history, scores and achievements." action={<span className="mock-tag">Mock data</span>} />

      <div className="grid grid-3">
        <StatCard label="Skill score" value={`${stats.skillScore}/100`} />
        <StatCard label="Average quiz score" value={`${avgQuiz}%`} hint={`${takenQuizzes.length} quizzes taken`} />
        <StatCard label="Lessons completed" value={stats.lessonsCompleted} />
      </div>

      <div className="section">
        <h2>By category</h2>
        <div className="form-stack">
          {categories.map((cat) => (
            <div key={cat.id} className="card">
              <h3>{cat.icon} {cat.title}</h3>
              <ProgressBar value={Math.round((cat.completed / cat.lessonCount) * 100)} label={cat.title} />
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Achievements</h2>
        <div className="grid grid-2">
          {achievements.map((a) => (
            <div key={a.id} className="card" style={{ opacity: a.earned ? 1 : 0.5 }}>
              <h3>{a.earned ? '🏅' : '🔒'} {a.title}</h3>
              <p>{a.earned ? 'Earned' : 'Locked'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
