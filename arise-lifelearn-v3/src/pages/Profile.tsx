import { useState, type FormEvent } from 'react';
import { useAuth } from '../auth/AuthContext';
import PageHeader from '../components/PageHeader';
import Notice from '../components/Notice';

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [notice, setNotice] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setNotice({ type: 'error', text: 'Name cannot be empty.' });
    if (!email.includes('@')) return setNotice({ type: 'error', text: 'Enter a valid email address.' });
    updateProfile(name.trim(), email.trim());
    setNotice({ type: 'success', text: 'Profile saved.' });
  };

  return (
    <div className="narrow-form" style={{ paddingTop: 40 }}>
      <PageHeader title="Profile" subtitle="Your account details." />
      <form className="form-stack" onSubmit={handleSave} noValidate>
        <div className="field">
          <label htmlFor="profile-name">Name</label>
          <input id="profile-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="profile-email">Email</label>
          <input id="profile-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        {notice && <Notice type={notice.type}>{notice.text}</Notice>}
        <button type="submit" className="btn btn-primary btn-block">Save profile</button>
      </form>
    </div>
  );
}
