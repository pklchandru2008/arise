import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import { categories, lessons as allLessons } from '../data/mockData';

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const category = categories.find((c) => c.id === categoryId);

  // Local completion state for the mock. Replaced by saved progress later.
  const [done, setDone] = useState<Record<string, boolean>>(
    () => Object.fromEntries(allLessons.map((l) => [l.id, l.completed])),
  );

  if (!category) {
    return (
      <div className="container-narrow">
        <div className="empty-state">
          Category not found. <Link to="/learn">Back to Learn</Link>
        </div>
      </div>
    );
  }

  const lessons = allLessons.filter((l) => l.categoryId === category.id);
  const completed = lessons.filter((l) => done[l.id]).length;
  const percent = lessons.length ? Math.round((completed / lessons.length) * 100) : 0;

  return (
    <div className="container-narrow">
      <p><Link to="/learn">← All categories</Link></p>
      <PageHeader title={`${category.icon} ${category.title}`} subtitle={category.description} />

      <div className="card" style={{ marginBottom: 24 }}>
        <ProgressBar value={percent} label="Category progress" />
        <p style={{ marginTop: 10 }}>{completed} of {lessons.length} lessons completed</p>
      </div>

      {lessons.length === 0 ? (
        <div className="empty-state">Lessons for this category are coming soon.</div>
      ) : (
        <div className="form-stack">
          {lessons.map((lesson) => (
            <div key={lesson.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <div>
                <h3>{lesson.title}</h3>
                <p>{lesson.minutes} min</p>
              </div>
              <button
                className={done[lesson.id] ? 'btn btn-secondary btn-small' : 'btn btn-primary btn-small'}
                onClick={() => setDone((prev) => ({ ...prev, [lesson.id]: !prev[lesson.id] }))}
              >
                {done[lesson.id] ? '✓ Completed (undo)' : 'Mark complete'}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
