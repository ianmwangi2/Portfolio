import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
    <h1
      style={{
        fontSize: '7rem',
        fontWeight: 700,
        background: 'var(--gradient-primary)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        lineHeight: 1,
        marginBottom: '1rem',
      }}
    >
      404
    </h1>
    <p style={{ color: 'var(--text-muted)', fontSize: '1.15rem', marginBottom: '2rem' }}>
      This page doesn&apos;t exist.
    </p>
    <Link to="/" style={{ color: 'var(--accent-cyan)', textDecoration: 'underline' }}>
      ← Back to home
    </Link>
  </div>
);

export default NotFound;
