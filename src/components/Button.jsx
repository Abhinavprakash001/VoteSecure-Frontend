/**
 * Reusable Button component with variants and loading state.
 */
import { Loader2 } from 'lucide-react';

const variants = {
  primary:   'bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-700 hover:to-purple-700 shadow-md hover:shadow-lg hover:shadow-violet-200',
  secondary: 'bg-violet-50 text-violet-700 hover:bg-violet-100 border border-violet-200',
  danger:    'bg-gradient-to-r from-red-500 to-rose-500 text-white hover:from-red-600 hover:to-rose-600 shadow-sm hover:shadow-md',
  outline:   'border-2 border-violet-500 text-violet-600 hover:bg-violet-50',
  ghost:     'text-violet-600 hover:bg-violet-50',
};

const sizes = {
  sm:  'px-3 py-1.5 text-sm',
  md:  'px-4 py-2 text-sm',
  lg:  'px-6 py-3 text-base',
};

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) => (
  <button
    disabled={disabled || loading}
    className={`
      inline-flex items-center justify-center gap-2
      font-semibold rounded-xl transition-all duration-200
      focus:outline-none focus:ring-2 focus:ring-violet-400 focus:ring-offset-2
      disabled:opacity-60 disabled:cursor-not-allowed
      hover:scale-[1.02] active:scale-[0.98]
      ${variants[variant]}
      ${sizes[size]}
      ${className}
    `}
    {...props}
  >
    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
    {children}
  </button>
);

export default Button;
