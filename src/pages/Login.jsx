/**
 * Login page – Aadhaar + password login.
 * On success: saves token, decodes role, redirects accordingly.
 */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Vote, CreditCard, Lock, Shield } from 'lucide-react';
import { login } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

const Login = () => {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { loginUser } = useAuth();

  const [aadhar,   setAadhar]   = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errors,   setErrors]   = useState({});
  const [loading,  setLoading]  = useState(false);
  const [toast,    setToast]    = useState({ message: '', type: 'info' });

  const closeToast = () => setToast({ message: '', type: 'info' });

  const validate = () => {
    const errs = {};
    if (!/^\d{12}$/.test(aadhar))  errs.aadhar   = 'Enter a valid 12-digit Aadhaar number.';
    if (password.length < 1)        errs.password = 'Password is required.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const data = await login(Number(aadhar), password);
      await loginUser(data.token);

      // Determine redirect: go back to where they came from, or role-based default
      const from    = location.state?.from?.pathname;
      const decoded = JSON.parse(atob(data.token.split('.')[1]));
      const role    = decoded?.role;

      if (from && from !== '/login' && from !== '/signup') {
        navigate(from, { replace: true });
      } else if (role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (err) {
      let msg = 'Login failed. Please check your credentials.';
      if (!err.response) {
        msg = 'Cannot reach the server. Check your internet connection and try again.';
      } else if (err.response.status === 401) {
        msg = err.response.data?.error || 'Invalid Aadhaar number or password.';
      } else if (err.response.data?.error) {
        msg = err.response.data.error;
      }
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4 py-10">
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow group-hover:bg-blue-700 transition-colors">
              <Vote className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">VoteSecure</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back</h1>
          <p className="text-slate-500 text-sm mt-1">Sign in to access your voting dashboard</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Aadhaar field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Aadhaar Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  placeholder="12-digit Aadhaar number"
                  value={aadhar}
                  onChange={(e) => { setAadhar(e.target.value); setErrors((er) => ({ ...er, aadhar: '' })); }}
                  autoComplete="off"
                  className={`w-full pl-9 pr-3 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.aadhar ? 'border-red-400 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
                />
              </div>
              {errors.aadhar && <p className="mt-1 text-xs text-red-600">{errors.aadhar}</p>}
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((er) => ({ ...er, password: '' })); }}
                  autoComplete="current-password"
                  className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.password ? 'border-red-400 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing in…</>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Security note */}
          <div className="mt-5 flex items-start gap-2 bg-blue-50 rounded-xl px-4 py-3 border border-blue-100">
            <Shield className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-blue-700">
              Your Aadhaar number is used only for authentication and is never stored or shared in plain text.
            </p>
          </div>

          <p className="mt-5 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <Link to="/signup" className="text-blue-600 font-semibold hover:underline">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
