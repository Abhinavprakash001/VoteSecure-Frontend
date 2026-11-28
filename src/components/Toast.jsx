/**
 * Toast – lightweight notification component.
 * Usage: <Toast message="..." type="success|error|info" onClose={fn} />
 */
import { useEffect } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const icons = {
  success: <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />,
  error:   <XCircle     className="w-5 h-5 text-red-400 flex-shrink-0" />,
  info:    <Info        className="w-5 h-5 text-violet-500 flex-shrink-0" />,
};

const bgColor = {
  success: 'bg-emerald-50 border-emerald-200 shadow-emerald-100',
  error:   'bg-red-50 border-red-200 shadow-red-100',
  info:    'bg-violet-50 border-violet-200 shadow-violet-100',
};

const Toast = ({ message, type = 'info', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className={`fixed top-4 left-4 right-4 sm:left-auto sm:top-5 sm:right-5 z-50 flex items-start gap-3 px-4 py-3.5 rounded-2xl border shadow-xl sm:max-w-sm animate-in ${bgColor[type]}`}>
      {icons[type]}
      <p className="text-sm text-gray-700 flex-1 font-medium">{message}</p>
      <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors ml-1 mt-0.5">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
