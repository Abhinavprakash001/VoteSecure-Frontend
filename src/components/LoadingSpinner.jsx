/**
 * LoadingSpinner – full-page or inline loading state.
 */
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ fullPage = false, message = 'Loading…' }) => {
  if (fullPage) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
        <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
          <Loader2 className="w-7 h-7 text-white animate-spin" />
        </div>
        <p className="text-slate-500 text-sm font-medium">{message}</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12 gap-3">
      <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
      <span className="text-slate-500 text-sm">{message}</span>
    </div>
  );
};

export default LoadingSpinner;
