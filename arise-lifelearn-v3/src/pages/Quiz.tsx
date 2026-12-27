import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { allLessons, getCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';
import { PASS_SCORE } from '../lib/progress';

export default function Quiz() {
  const { progress } = useProgress();
  const attempted = Object.keys(progress.bestScores).length;

  return (
    <div className="container-narrow">
      <PageHeader title="Quiz" subtitle={`Test what you know. A score of ${PASS_SCORE}% or more passes a quiz.`} />

      <p className="muted-small">Quizzes taken: {attempted} of {allLessons.length}</p>

      {allLessons.length === 0 ? (
        <div className="empty-state">Quizzes will appear here as lessons are added.</div>
      ) : (
        <div className="grid grid-3" style={{ marginTop: 16 }}>
          {allLessons.map((lesson) => {
            const best = progress.bestScores[lesson.id];
            return (
              <div key={lesson.id} className="card">
                <span className="muted-small">{getCategory(lesson.categoryId)?.title}</span>
                <h3>{lesson.title}</h3>
                <p>{lesson.quiz.length} questions</p>
                <div className="card-meta">
                  <span>Best: {best === undefined ? 'Not taken' : `${best}%`}</span>
                  <span>{best !== undefined && best >= PASS_SCORE ? '✓ Passed' : ''}</span>
                </div>
                <Link to={`/learn/${lesson.categoryId}/${lesson.id}#quiz`} className="btn btn-primary btn-small btn-block" style={{ marginTop: 14 }}>
                  {best === undefined ? 'Take quiz' : 'Retake quiz'}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
