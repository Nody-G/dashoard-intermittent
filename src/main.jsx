import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null, info: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    this.setState({ info })
    console.error('[ErrorBoundary] Caught error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      const err = this.state.error
      const stack = this.state.info?.componentStack || ''
      return (
        <div style={{
          fontFamily: 'monospace',
          padding: '2rem',
          background: '#1e1e2e',
          color: '#f38ba8',
          minHeight: '100vh',
          whiteSpace: 'pre-wrap',
          overflow: 'auto',
        }}>
          <h1 style={{ color: '#cba6f7', fontSize: '1.5rem', marginBottom: '1rem' }}>
            ❌ Erreur de rendu React
          </h1>
          <div style={{ background: '#313244', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <strong style={{ color: '#f38ba8' }}>{err?.name}: </strong>
            <span style={{ color: '#cdd6f4' }}>{err?.message}</span>
          </div>
          <details open>
            <summary style={{ color: '#89b4fa', cursor: 'pointer', marginBottom: '0.5rem' }}>Stack trace de l'erreur</summary>
            <pre style={{ color: '#a6e3a1', fontSize: '0.8rem', overflowX: 'auto' }}>{err?.stack}</pre>
          </details>
          <details>
            <summary style={{ color: '#89b4fa', cursor: 'pointer', margin: '1rem 0 0.5rem' }}>Composant React incriminé</summary>
            <pre style={{ color: '#fab387', fontSize: '0.8rem', overflowX: 'auto' }}>{stack}</pre>
          </details>
        </div>
      )
    }
    return this.props.children
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
