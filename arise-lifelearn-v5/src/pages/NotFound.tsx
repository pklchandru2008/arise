import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-narrow" style={{ textAlign: 'center', padding: '80px 24px' }}>
      <h1>Page not found</h1>
      <p className="page-subtitle">The page you are looking for does not exist.</p>
      <p style={{ marginTop: 24 }}>
        <Link to="/" className="btn btn-primary">Go to home</Link>
      </p>
    </div>
  );
}
