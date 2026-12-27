import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div>
          <strong className="brand">LifeLearn</strong>
          <p>Practical life skills, learned by doing.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/learn">Learn</Link>
          <Link to="/practice">Practice</Link>
          <Link to="/quiz">Quiz</Link>
          <Link to="/settings">Settings</Link>
        </nav>
        <p className="footer-copy">© {new Date().getFullYear()} LifeLearn by Arise</p>
      </div>
    </footer>
  );
}
