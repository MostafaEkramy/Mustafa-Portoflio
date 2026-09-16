import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = async () => {
    // Unregister any stale service workers and clear browser caches
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((reg) => reg.unregister()));
    }
    if ('caches' in window) {
      const names = await caches.keys();
      await Promise.all(names.map((name) => caches.delete(name)));
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '60vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            gap: '1.25rem',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: 'rgba(239, 68, 68, 0.12)',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.75rem',
              fontWeight: 'bold',
            }}
          >
            !
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-primary, #fff)' }}>
            Something went wrong loading this section
          </h2>
          <p
            style={{
              color: 'var(--text-secondary, #94a3b8)',
              maxWidth: '460px',
              lineHeight: 1.6,
              fontSize: '0.95rem',
              margin: 0,
            }}
          >
            A network or cache issue prevented this component from loading properly.
          </p>
          <button
            onClick={this.handleReload}
            className="btn btn-primary"
            style={{
              marginTop: '0.5rem',
              padding: '0.65rem 1.5rem',
              cursor: 'pointer',
            }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
