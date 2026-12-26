import { useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import Notice from '../components/Notice';
import { getCategory, getLesson, getLessonsForCategory } from '../content';
import { PASS_SCORE } from '../lib/progress';
import { useProgress, type QuizResult } from '../progress/ProgressContext';
import type { Lesson } from '../types';

export default function LessonDetail() {
  const { categoryId, lessonId } = useParams();
  const lesson = getLesson(lessonId);

  if (!lesson || lesson.categoryId !== categoryId) {
    return (
      <div className="container-narrow">
        <div className="empty-state">
          Lesson not found. <Link to="/learn">Back to Learn</Link>
        </div>
      </div>
    );
  }

  // key resets quiz state when the user moves to another lesson.
  return <LessonView key={lesson.id} lesson={lesson} />;
}

function LessonView({ lesson }: { lesson: Lesson }) {
  const category = getCategory(lesson.categoryId);
  const { progress, submitQuiz, completeLesson, togglePractice } = useProgress();

  const lessonsInCategory = getLessonsForCategory(lesson.categoryId);
  const index = lessonsInCategory.findIndex((l) => l.id === lesson.id);
  const prevLesson = index > 0 ? lessonsInCategory[index - 1] : null;
  const nextLesson = index < lessonsInCategory.length - 1 ? lessonsInCategory[index + 1] : null;

  const [answers, setAnswers] = useState<number[]>(() => lesson.quiz.map(() => -1));
  const [result, setResult] = useState<QuizResult | null>(null);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const bestScore = progress.bestScores[lesson.id];
  const practiceDone = progress.practiceDone.includes(lesson.id);
  const allAnswered = answers.every((a) => a >= 0);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!allAnswered) {
      setMessage({ type: 'error', text: 'Answer every question before you submit.' });
      return;
    }
    const res = submitQuiz(lesson, answers);
    setResult(res);
    setMessage(
      res.passed
        ? { type: 'success', text: `You scored ${res.score}%. You can now mark this lesson as completed.` }
        : { type: 'info', text: `You scored ${res.score}%. You need ${PASS_SCORE}% to pass. Review the lesson and try again.` },
    );
  };

  const handleRetry = () => {
    setAnswers(lesson.quiz.map(() => -1));
    setResult(null);
    setMessage(null);
  };

  const handleComplete = () => {
    const outcome = completeLesson(lesson.id);
    setMessage(
      outcome.ok
        ? { type: 'success', text: 'Lesson completed. Well done!' }
        : { type: 'error', text: outcome.reason ?? 'Could not complete this lesson.' },
    );
  };

  return (
    <div className="container-narrow lesson-page">
      <p className="breadcrumb">
        <Link to="/learn">Learn</Link> / <Link to={`/learn/${lesson.categoryId}`}>{category?.title}</Link>
      </p>

      <header className="lesson-header">
        <span className="badge badge-beginner">{category?.difficulty}</span>
        <h1>{lesson.title}</h1>
        <p className="muted-small">
          {lesson.minutes} min · {lesson.quiz.length} quiz questions
          {isCompleted && <strong className="done-tag"> · Completed</strong>}
        </p>
      </header>

      {message && <Notice type={message.type}>{message.text}</Notice>}

      <section className="lesson-section">
        <h2>Introduction</h2>
        <p>{lesson.introduction}</p>
      </section>

      <section className="lesson-section">
        <h2>Learning objectives</h2>
        <ul>{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Step-by-step</h2>
        <ol>{lesson.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>

      <section className="lesson-section">
        <h2>Real-life examples</h2>
        <ul>{lesson.examples.map((ex) => <li key={ex}>{ex}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Important tips</h2>
        <ul>{lesson.tips.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Common mistakes</h2>
        <ul>{lesson.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>

      <section className="lesson-section">
        <h2>Knowledge check</h2>
        <p className="muted-small">Think about each question, then tap to reveal the answer.</p>
        {lesson.knowledgeCheck.map((item, i) => (
          <div key={item.question} className="knowledge-item">
            <p><strong>{item.question}</strong></p>
            <button className="btn btn-secondary btn-small" onClick={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}>
              {revealed[i] ? 'Hide answer' : 'Show answer'}
            </button>
            {revealed[i] && <p className="answer-text">{item.answer}</p>}
          </div>
        ))}
      </section>

      <section className="lesson-section" id="quiz">
        <h2>Short quiz</h2>
        <p className="muted-small">
          Best score so far: {bestScore === undefined ? 'not taken yet' : `${bestScore}%`}. Pass mark: {PASS_SCORE}%.
        </p>

        <form onSubmit={handleSubmit}>
          {lesson.quiz.map((q, qi) => (
            <fieldset key={q.id} className="quiz-question" disabled={result !== null}>
              <legend>{qi + 1}. {q.question}</legend>
              {q.options.map((opt, oi) => {
                const selected = answers[qi] === oi;
                const isCorrect = result !== null && oi === q.answerIndex;
                const isWrong = result !== null && selected && oi !== q.answerIndex;
                return (
                  <label
                    key={opt}
                    className={`quiz-option${isCorrect ? ' correct' : ''}${isWrong ? ' wrong' : ''}`}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      checked={selected}
                      onChange={() => setAnswers((prev) => prev.map((a, i) => (i === qi ? oi : a)))}
                    />
                    {opt}
                  </label>
                );
              })}
              {result !== null && <p className="muted-small">{q.explanation}</p>}
            </fieldset>
          ))}

          {result === null ? (
            <button type="submit" className="btn btn-primary" disabled={!allAnswered}>Submit quiz</button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={handleRetry}>Try again</button>
          )}
        </form>
      </section>

      <section className="lesson-section">
        <h2>Practice task</h2>
        <p>{lesson.practice}</p>
        <button className="btn btn-secondary" onClick={() => togglePractice(lesson.id)}>
          {practiceDone ? '✓ Practice done (undo)' : 'Mark practice done'}
        </button>
      </section>

      <section className="lesson-section lesson-complete">
        <button
          className="btn btn-primary"
          onClick={handleComplete}
          disabled={isCompleted}
          title={isCompleted ? 'Already completed' : `Pass the quiz with ${PASS_SCORE}% first`}
        >
          {isCompleted ? '✓ Completed' : 'Mark as Completed'}
        </button>
        {!isCompleted && (bestScore ?? 0) < PASS_SCORE && (
          <p className="muted-small">Pass the quiz with at least {PASS_SCORE}% to unlock this button.</p>
        )}
      </section>

      <nav className="lesson-nav" aria-label="Lesson navigation">
        {prevLesson ? (
          <Link to={`/learn/${lesson.categoryId}/${prevLesson.id}`} className="btn btn-secondary">← {prevLesson.title}</Link>
        ) : <span />}
        {nextLesson ? (
          <Link to={`/learn/${lesson.categoryId}/${nextLesson.id}`} className="btn btn-primary">{nextLesson.title} →</Link>
        ) : (
          <Link to={`/learn/${lesson.categoryId}`} className="btn btn-secondary">Back to category</Link>
        )}
      </nav>
    </div>
  );
}
