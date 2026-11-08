import React from 'react'

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Log error cleanly without crashing or exposing private data
    console.error('ShubhSadi UI Error caught by boundary:', error?.message)
  }

  resetError = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-fallback-view" role="alert">
          <div className="error-card">
            <span className="error-ornament" aria-hidden="true">✦</span>
            <p className="eyebrow">ShubhSadi Service Recovery</p>
            <h2>Something unexpected occurred.</h2>
            <p className="error-description">
              We encountered a temporary interface issue. Your local demonstration data remains safe.
            </p>
            <div className="button-row">
              <button
                className="button button-primary"
                type="button"
                onClick={this.resetError}
              >
                Try Again
              </button>
              <a className="button button-outline" href="/">
                Return to Homepage
              </a>
            </div>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary

