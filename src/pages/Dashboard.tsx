import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import { achievements, categories, dailyChallenge, lessons, quizzes, stats } from '../data/mockData';

export default function Dashboard() {
  const { user } = useAuth();
  const recommended = lessons.filter((l) => !l.completed).slice(0, 3);
  const earned = achievements.filter((a) => a.earned);

  return (
    <div className="container-narrow">
      <PageHeader
        title={`Welcome back, ${user?.name ?? 'Student'}`}
        subtitle="Here is your learning overview."
        action={<span className="mock-tag">Mock data</span>}
      />

      <div className="grid grid-4">
        <StatCard label="Lessons completed" value={stats.lessonsCompleted} />
        <StatCard label="Learning streak" value={`${stats.streakDays} days`} />
        <StatCard label="Skill score" value={`${stats.skillScore}/100`} />
        <StatCard label="Achievements" value={`${earned.length}/${achievements.length}`} />
      </div>

      <div className="section grid grid-2">
        <Link to="/daily-challenges" className="card card-link">
          <span className="card-icon">⚡</span>
          <h3>Today's challenge</h3>
          <p>{dailyChallenge.title}</p>
          <div className="card-meta"><span>{dailyChallenge.minutes} mins</span><span>Open →</span></div>
        </Link>

        <div className="card">
          <h3>Learning progress</h3>
          <ProgressBar value={stats.skillScore} label="Overall progress" />
          <p style={{ marginTop: 14 }}>
            <Link to="/progress">View full progress →</Link>
          </p>
        </div>
      </div>

      <div className="section">
        <h2>Recommended lessons</h2>
        <div className="grid grid-3">
          {recommended.map((lesson) => (
            <Link key={lesson.id} to={`/learn/${lesson.categoryId}`} className="card card-link">
              <h3>{lesson.title}</h3>
              <div className="card-meta"><span>{lesson.minutes} min</span><span>Start →</span></div>
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Quiz performance</h2>
        <div className="grid grid-3">
          {quizzes.map((quiz) => (
            <div key={quiz.id} className="card">
              <h3>{quiz.title}</h3>
              <p>{quiz.questions} questions</p>
              <div className="card-meta">
                <span>Best score</span>
                <span>{quiz.bestScore === null ? 'Not taken' : `${quiz.bestScore}%`}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Categories</h2>
        <div className="grid grid-3">
          {categories.slice(0, 6).map((cat) => (
            <Link key={cat.id} to={`/learn/${cat.id}`} className="card card-link">
              <span className="card-icon">{cat.icon}</span>
              <h3>{cat.title}</h3>
              <ProgressBar value={Math.round((cat.completed / cat.lessonCount) * 100)} label={cat.title} />
            </Link>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Achievements</h2>
        <div className="grid grid-4">
          {achievements.map((a) => (
            <div key={a.id} className="card" style={{ opacity: a.earned ? 1 : 0.5 }}>
              <span className="card-icon">{a.earned ? '🏅' : '🔒'}</span>
              <h3>{a.title}</h3>
              <p>{a.earned ? 'Earned' : 'Locked'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
