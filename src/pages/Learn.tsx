import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SearchBar from '../components/SearchBar';
import ProgressBar from '../components/ProgressBar';
import { categories } from '../data/mockData';

export default function Learn() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter(
      (c) => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="container-narrow">
      <PageHeader title="Learn" subtitle="Choose a life skills category to start." />
      <SearchBar value={query} onChange={setQuery} placeholder="Search categories…" />

      {filtered.length === 0 ? (
        <div className="empty-state">No categories match “{query}”.</div>
      ) : (
        <div className="grid grid-3">
          {filtered.map((cat) => (
            <Link key={cat.id} to={`/learn/${cat.id}`} className="card card-link">
              <span className="card-icon">{cat.icon}</span>
              <h3>{cat.title}</h3>
              <p>{cat.description}</p>
              <div style={{ marginTop: 14 }}>
                <ProgressBar value={Math.round((cat.completed / cat.lessonCount) * 100)} label={cat.title} />
              </div>
              <div className="card-meta"><span>{cat.completed}/{cat.lessonCount} lessons</span></div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
