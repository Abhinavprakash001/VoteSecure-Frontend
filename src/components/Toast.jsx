/**
 * Toast – lightweight notification component.
 * Usage: <Toast message="..." type="success|error|info" onClose={fn} />
 */
import { useEffect } from 'react';
import { CheckCircle2, XCircle, Info, X } from 'lucide-react';

const icons = {
  success: <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />,
  error:   <XCircle     className="w-5 h-5 text-red-500 flex-shrink-0" />,
  info:    <Info        className="w-5 h-5 text-blue-500 flex-shrink-0" />,
};

const bgColor = {
  success: 'bg-green-50 border-green-200',
  error:   'bg-red-50 border-red-200',
  info:    'bg-blue-50 border-blue-200',
};

const Toast = ({ message, type = 'info', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  return (
    <div className={`fixed top-5 right-5 z-50 flex items-start gap-3 px-4 py-3 rounded-xl border shadow-lg max-w-sm animate-in fade-in slide-in-from-top-2 ${bgColor[type]}`}>
      {icons[type]}
      <p className="text-sm text-slate-700 flex-1">{message}</p>
      <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors ml-1">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Toast;
