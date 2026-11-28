/**
 * LoadingSpinner – full-page or inline loading state.
 */
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ fullPage = false, message = 'Loading…' }) => {
  if (fullPage) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-5 bg-violet-50">
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl shadow-violet-200 animate-float">
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          </div>
          <div className="absolute -inset-2 bg-violet-200 rounded-3xl opacity-30 animate-pulse" />
        </div>
        <p className="text-violet-600 text-sm font-medium">{message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4">
      <div className="relative">
        <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-violet-200">
          <Loader2 className="w-6 h-6 text-white animate-spin" />
        </div>
        <div className="absolute -inset-1.5 bg-violet-200 rounded-2xl opacity-40 animate-pulse" />
      </div>
      <span className="text-violet-500 text-sm font-medium">{message}</span>
    </div>
  );
};

export default LoadingSpinner;
