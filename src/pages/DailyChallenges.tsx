import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import ProgressBar from '../components/ProgressBar';
import Notice from '../components/Notice';
import { dailyChallenge } from '../data/mockData';

const week = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function DailyChallenges() {
  const [completed, setCompleted] = useState(false);
  const progress = completed ? 100 : dailyChallenge.progress;

  return (
    <div className="container-narrow">
      <PageHeader title="Daily challenges" subtitle="One short task a day keeps your streak alive." />

      <div className="card">
        <span className="pill-peach">Today</span>
        <h2 style={{ marginTop: 12, fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 22 }}>{dailyChallenge.title}</h2>
        <p style={{ marginTop: 6 }}>{dailyChallenge.description}</p>
        <p style={{ marginTop: 6 }}>Time: {dailyChallenge.minutes} minutes</p>
        <div style={{ marginTop: 16 }}>
          <ProgressBar value={progress} label="Challenge progress" />
        </div>
        <div style={{ marginTop: 18, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => setCompleted((v) => !v)}>
            {completed ? 'Undo completion' : 'Mark challenge complete'}
          </button>
        </div>
        {completed && <Notice type="success">Challenge complete. Your streak continues.</Notice>}
      </div>

      <div className="section">
        <h2>This week</h2>
        <div className="grid grid-4">
          {week.map((day, i) => (
            <div key={day} className="card" style={{ textAlign: 'center' }}>
              <h3>{day}</h3>
              <p>{i < 6 || completed ? '✓ Done' : 'Today'}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
