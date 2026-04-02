import Link from 'next/link';

export default function NotFound() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--background)',
      color: 'var(--foreground)',
      textAlign: 'center',
      padding: '24px',
    }}>
      <h1 style={{ fontSize: '6rem', fontWeight: '800', opacity: 0.1, marginBottom: '-20px' }}>404</h1>
      <h2 style={{ marginBottom: '12px' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>
        This page doesn&apos;t exist or hasn&apos;t been published yet.
      </p>
      <Link
        href="/"
        style={{
          display: 'inline-flex',
          padding: '12px 24px',
          background: 'var(--primary)',
          color: '#fff',
          borderRadius: 'var(--radius-sm)',
          fontWeight: '500',
        }}
      >
        Go Home
      </Link>
    </div>
  );
}
