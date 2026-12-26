import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { allLessons, getCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';

export default function Practice() {
  const { progress, togglePractice } = useProgress();

  return (
    <div className="container-narrow">
      <PageHeader title="Practice" subtitle="Hands-on tasks from each lesson. Tick them off when you have done them." />

      {allLessons.length === 0 ? (
        <div className="empty-state">Practice tasks will appear here as lessons are added.</div>
      ) : (
        <div className="form-stack">
          {allLessons.map((lesson) => {
            const done = progress.practiceDone.includes(lesson.id);
            return (
              <div key={lesson.id} className="card practice-card">
                <div>
                  <span className="muted-small">{getCategory(lesson.categoryId)?.title}</span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.practice}</p>
                  <Link to={`/learn/${lesson.categoryId}/${lesson.id}`} className="rec-link">Open lesson →</Link>
                </div>
                <button
                  className={done ? 'btn btn-secondary btn-small' : 'btn btn-primary btn-small'}
                  onClick={() => togglePractice(lesson.id)}
                >
                  {done ? '✓ Done (undo)' : 'Mark done'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
