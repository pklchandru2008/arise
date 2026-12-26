import { Link, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import { getCategory, getLessonsForCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const category = getCategory(categoryId);
  const { progress, stats } = useProgress();

  if (!category) {
    return (
      <div className="container-narrow">
        <div className="empty-state">
          Category not found. <Link to="/learn">Back to Learn</Link>
        </div>
      </div>
    );
  }

  const lessons = getLessonsForCategory(category.id);
  const categoryStats = stats.categoryProgress[category.id] ?? { total: 0, completed: 0, percent: 0 };
  const firstIncomplete = lessons.find((l) => !progress.completedLessons.includes(l.id));

  return (
    <div className="container-narrow">
      <p className="breadcrumb"><Link to="/learn">← All categories</Link></p>
      <PageHeader
        title={`${category.icon} ${category.title}`}
        subtitle={category.description}
        action={
          firstIncomplete ? (
            <Link to={`/learn/${category.id}/${firstIncomplete.id}`} className="btn btn-primary">
              {categoryStats.completed > 0 ? 'Continue learning' : 'Start Learning'}
            </Link>
          ) : null
        }
      />

      <div className="card category-summary">
        <div className="category-meta">
          <span className={`badge badge-${category.difficulty.toLowerCase()}`}>{category.difficulty}</span>
          <span>~{category.estimatedMinutes} min</span>
          <span>{lessons.length} lessons</span>
        </div>
        <ProgressBar value={categoryStats.percent} label="Category progress" />
        <p className="muted-small">{categoryStats.completed} of {lessons.length} lessons completed</p>
      </div>

      <div className="section">
        <h2>Topics</h2>
        <div className="grid grid-2">
          {category.topics.map((topic) => {
            const topicLessons = lessons.filter((l) => l.topicId === topic.id);
            return (
              <div key={topic.id} className="card">
                <h3>{topic.title}</h3>
                <ul className="subtopic-list">
                  {topic.subtopics.map((s) => <li key={s}>{s}</li>)}
                </ul>
                {topicLessons.length > 0 ? (
                  topicLessons.map((lesson) => {
                    const done = progress.completedLessons.includes(lesson.id);
                    return (
                      <Link key={lesson.id} to={`/learn/${category.id}/${lesson.id}`} className="lesson-row">
                        <span>{done ? '✅' : '▶️'} {lesson.title}</span>
                        <span className="muted-small">{lesson.minutes} min</span>
                      </Link>
                    );
                  })
                ) : (
                  <p className="muted-small">Lesson coming soon.</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
