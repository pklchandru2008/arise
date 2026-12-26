import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import ProgressBar from '../components/ProgressBar';
import { allCategories, getLessonsForCategory } from '../content';
import { useProgress } from '../progress/ProgressContext';
import type { Difficulty } from '../types';

const levels: ('All' | Difficulty)[] = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function Learn() {
  const { stats } = useProgress();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState<'All' | Difficulty>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allCategories.filter((c) => {
      const matchesText = !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
      const matchesLevel = level === 'All' || c.difficulty === level;
      return matchesText && matchesLevel;
    });
  }, [query, level]);

  return (
    <div className="container-narrow">
      <PageHeader title="Learn" subtitle="Choose a category and start with the first lesson." />

      <SearchBar value={query} onChange={setQuery} placeholder="Search categories…" />

      <div className="filter-row" role="group" aria-label="Filter by difficulty">
        {levels.map((l) => (
          <button
            key={l}
            className={level === l ? 'chip chip-active' : 'chip'}
            onClick={() => setLevel(l)}
            aria-pressed={level === l}
          >
            {l}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">No categories match your search or filter.</div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((cat) => {
            const lessonCount = getLessonsForCategory(cat.id).length;
            const progress = stats.categoryProgress[cat.id];
            const hasLessons = lessonCount > 0;
            return (
              <div key={cat.id} className="card category-card">
                <div className="category-top">
                  <span className="card-icon" aria-hidden="true">{cat.icon}</span>
                  <span className={`badge badge-${cat.difficulty.toLowerCase()}`}>{cat.difficulty}</span>
                </div>
                <h3>{cat.title}</h3>
                <p>{cat.description}</p>

                <div className="category-meta">
                  <span>{lessonCount} {lessonCount === 1 ? 'lesson' : 'lessons'}</span>
                  <span>~{cat.estimatedMinutes} min</span>
                </div>

                <ProgressBar value={progress?.percent ?? 0} label={`${cat.title} progress`} />
                <p className="muted-small">{progress?.completed ?? 0} of {lessonCount} lessons completed</p>

                {hasLessons ? (
                  <Link to={`/learn/${cat.id}`} className="btn btn-primary btn-block">Start Learning</Link>
                ) : (
                  <button className="btn btn-secondary btn-block" disabled>Lessons coming soon</button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
