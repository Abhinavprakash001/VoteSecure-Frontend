/**
 * Login page – Aadhaar + password login.
 * On success: saves token, decodes role, redirects accordingly.
 */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Eye, EyeOff, Vote, CreditCard, Lock, Shield, Sparkles } from 'lucide-react';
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
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 flex items-center py-10 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />

      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <div className="page-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left welcome & trust panel */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <Link to="/" className="inline-flex items-center gap-2.5 group mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-200 group-hover:scale-110 transition-all duration-200">
                <Vote className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">Vote<span className="text-violet-600">Secure</span></span>
            </Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 mb-3 tracking-tight">
              Welcome back! 👋
            </h1>
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Sign in with your Aadhaar card number to access your voting dashboard, view candidates, and check live election results.
            </p>

            <div className="hidden lg:grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-violet-100 shadow-sm flex items-start gap-3">
                <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-indigo-950">JWT Protected</h3>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">Secure token-based session handling.</p>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-blue-100 shadow-sm flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lock className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-indigo-950">One Vote Policy</h3>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">Strict one-vote-per-citizen verification.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right login form card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-violet-100 shadow-xl shadow-violet-100/50 p-6 sm:p-8 max-w-lg mx-auto lg:ml-auto lg:mr-0">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Aadhaar field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Aadhaar Card Number</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-violet-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-3 h-3 text-violet-600" />
                </div>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  placeholder="12-digit Aadhaar number"
                  value={aadhar}
                  onChange={(e) => { setAadhar(e.target.value); setErrors((er) => ({ ...er, aadhar: '' })); }}
                  autoComplete="off"
                  className={`w-full pl-11 pr-3 py-3 border-2 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-200 ${errors.aadhar ? 'border-red-300 bg-red-50 focus:border-red-400' : 'border-violet-100 bg-violet-50/50 hover:border-violet-200 focus:border-violet-400 focus:bg-white'}`}
                />
              </div>
              {errors.aadhar && <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">⚠️ {errors.aadhar}</p>}
            </div>

            {/* Password field */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-violet-100 rounded-lg flex items-center justify-center">
                  <Lock className="w-3 h-3 text-violet-600" />
                </div>
                <input
                  type={showPass ? 'text' : 'password'}
                  placeholder="Your password"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((er) => ({ ...er, password: '' })); }}
                  autoComplete="current-password"
                  className={`w-full pl-11 pr-11 py-3 border-2 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-200 ${errors.password ? 'border-red-300 bg-red-50 focus:border-red-400' : 'border-violet-100 bg-violet-50/50 hover:border-violet-200 focus:border-violet-400 focus:bg-white'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-violet-600 transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">⚠️ {errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-200 hover:scale-[1.02] active:scale-[0.98] text-base"
            >
              {loading ? (
                <><span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Signing in…</>
              ) : (
                <><Sparkles className="w-5 h-5" /> Sign In</>
              )}
            </button>
          </form>

          {/* Security note */}
          <div className="mt-5 flex items-start gap-2.5 bg-violet-50 rounded-2xl px-4 py-3.5 border border-violet-100">
            <Shield className="w-4 h-4 text-violet-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs text-violet-700 leading-relaxed">
              Your Aadhaar number is used only for authentication and is never stored or shared in plain text.
            </p>
          </div>

          <p className="mt-5 text-center text-sm text-gray-500">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="text-violet-600 font-bold hover:text-purple-600 transition-colors">Create one</Link>
          </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
