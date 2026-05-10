import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import './NotFoundPage.css'

export default function NotFoundPage() {
  const error = useRouteError()
  const is404 = !error || isRouteErrorResponse(error)

  return (
    <div className="not-found-page">
      <div className="not-found-orb"></div>
      <div className="container not-found-content">
        <div className="not-found-code">404</div>
        <h1 className="not-found-heading">Page not found</h1>
        <p className="not-found-desc">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn-primary btn-lg">
            ← Go home
          </Link>
          <Link to="/features" className="btn-ghost btn-lg">
            Explore features
          </Link>
        </div>
      </div>
    </div>
  )
}
