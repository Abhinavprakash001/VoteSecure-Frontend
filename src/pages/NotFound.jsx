/**
 * NotFound (404) page.
 */
import { Link } from 'react-router-dom';
import { Vote } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 text-center">
    <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
      <Vote className="w-8 h-8 text-white" />
    </div>
    <h1 className="text-6xl font-extrabold text-slate-800 mb-3">404</h1>
    <h2 className="text-xl font-semibold text-slate-600 mb-2">Page not found</h2>
    <p className="text-slate-400 text-sm mb-8 max-w-xs">
      The page you're looking for doesn't exist or has been moved.
    </p>
    <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-sm">
      Back to Home
    </Link>
  </div>
);

export default NotFound;
