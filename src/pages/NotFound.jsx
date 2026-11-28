/**
 * NotFound (404) page.
 */
import { Link } from 'react-router-dom';
import { Vote, ArrowLeft } from 'lucide-react';

const NotFound = () => (
  <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 flex flex-col items-center justify-center text-center relative overflow-hidden py-12">
    {/* Background decorations */}
    <div className="absolute top-20 left-10 w-64 h-64 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
    <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1.5s' }} />

    <div className="page-container relative">
      <div className="w-20 h-20 bg-gradient-to-br from-violet-600 to-purple-600 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-violet-200 mx-auto animate-float">
        <Vote className="w-10 h-10 text-white" />
      </div>
      <h1 className="text-7xl sm:text-8xl font-extrabold mb-3 gradient-text">404</h1>
      <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">Page not found</h2>
      <p className="text-gray-400 text-sm mb-8 max-w-xs mx-auto leading-relaxed">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all duration-200 shadow-lg shadow-violet-200 hover:shadow-xl hover:scale-[1.02]"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>
    </div>
  </div>
);

export default NotFound;
