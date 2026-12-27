import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';

interface Prefs {
  emailReminders: boolean;
  dailyChallengeReminder: boolean;
  showStreak: boolean;
}

const defaults: Prefs = { emailReminders: true, dailyChallengeReminder: true, showStreak: true };

export default function Settings() {
  const [prefs, setPrefs] = useState<Prefs>(defaults);
  const [saved, setSaved] = useState(false);

  const toggle = (key: keyof Prefs) => {
    setPrefs((p) => ({ ...p, [key]: !p[key] }));
    setSaved(false);
  };

  return (
    <div className="narrow-form" style={{ paddingTop: 40 }}>
      <PageHeader title="Settings" subtitle="Choose how LifeLearn works for you." />
      <div className="form-stack">
        <label className="checkbox-row">
          <input type="checkbox" checked={prefs.emailReminders} onChange={() => toggle('emailReminders')} />
          Email reminders
        </label>
        <label className="checkbox-row">
          <input type="checkbox" checked={prefs.dailyChallengeReminder} onChange={() => toggle('dailyChallengeReminder')} />
          Daily challenge reminder
        </label>
        <label className="checkbox-row">
          <input type="checkbox" checked={prefs.showStreak} onChange={() => toggle('showStreak')} />
          Show streak on dashboard
        </label>

        <button className="btn btn-primary btn-block" onClick={() => setSaved(true)}>
          Save settings
        </button>
        {saved && <Notice type="success">Settings saved on this device.</Notice>}
        <Notice type="info">Settings are not stored on a server yet. They will be saved to the database in a later module.</Notice>
      </div>
    </div>
  );
}
