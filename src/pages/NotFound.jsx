import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

export default function NotFound() {
  return (
    <div className="container page">
      <EmptyState
        icon="book"
        title="Page not found"
        message="The page you're looking for has wandered off the shelf."
        action={
          <Link to="/" className="btn btn--primary">
            Back to Home
          </Link>
        }
      />
    </div>
  );
}
