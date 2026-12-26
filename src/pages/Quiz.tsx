import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';
import { quizzes } from '../data/mockData';

export default function Quiz() {
  const [notice, setNotice] = useState<string | null>(null);

  return (
    <div className="container-narrow">
      <PageHeader title="Quiz" subtitle="Test what you know by topic." />
      {notice && <Notice type="info">{notice}</Notice>}

      <div className="grid grid-3">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="card">
            <h3>{quiz.title}</h3>
            <p>{quiz.questions} questions</p>
            <div className="card-meta">
              <span>Best: {quiz.bestScore === null ? '—' : `${quiz.bestScore}%`}</span>
            </div>
            <button
              className="btn btn-primary btn-small btn-block"
              style={{ marginTop: 14 }}
              onClick={() => setNotice(`“${quiz.title}” questions are not connected yet. The quiz engine is part of the next module.`)}
            >
              Start quiz
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
