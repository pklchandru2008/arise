import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

const appLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/learn', label: 'Learn' },
  { to: '/education', label: 'Education' },
  { to: '/practice', label: 'Practice' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/daily-challenges', label: 'Daily Challenges' },
  { to: '/progress', label: 'Progress' },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          LifeLearn
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>

        <nav className={open ? 'nav-links open' : 'nav-links'}>
          {user &&
            appLinks.map((link) => (
              <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)}>
                {link.label}
              </NavLink>
            ))}

          {user ? (
            <div className="nav-account">
              <NavLink to="/profile" onClick={() => setOpen(false)}>Profile</NavLink>
              <NavLink to="/settings" onClick={() => setOpen(false)}>Settings</NavLink>
              <button className="btn btn-secondary btn-small" onClick={handleLogout}>Log out</button>
            </div>
          ) : (
            <div className="nav-account">
              <NavLink to="/login" onClick={() => setOpen(false)}>Log in</NavLink>
              <Link to="/signup" className="btn btn-primary btn-small" onClick={() => setOpen(false)}>
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
