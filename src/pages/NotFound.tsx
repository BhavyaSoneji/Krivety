import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="wrap py-32">
      <p className="eyebrow-text">404</p>
      <h1 className="display mt-4 text-5xl">Page not found.</h1>
      <div className="mt-8 flex gap-6 text-sm text-blue underline underline-offset-4">
        <Link to="/">Home</Link>
        <Link to="/collections">Collections</Link>
      </div>
    </div>
  );
}
