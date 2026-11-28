/**
 * Signup page – new voter registration.
 * Fields match the backend User schema exactly.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Vote, User, Phone, Mail, MapPin, CreditCard, Lock, Calendar, Sparkles, Shield, CheckCircle2 } from 'lucide-react';
import { signup } from '../services/authService';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';

const initialForm = {
  name:            '',
  age:             '',
  mobile:          '',
  email:           '',
  address:         '',
  aadharCardNumber:'',
  password:        '',
  confirmPassword: '',
};

const InputField = ({ label, icon: Icon, error, ...props }) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-violet-100 rounded-lg flex items-center justify-center">
          <Icon className="w-3 h-3 text-violet-600" />
        </div>
      )}
      <input
        className={`w-full ${Icon ? 'pl-11' : 'pl-3'} pr-3 py-3 border-2 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-200 ${
          error ? 'border-red-300 bg-red-50 focus:border-red-400' : 'border-violet-100 bg-violet-50/50 hover:border-violet-200 focus:border-violet-400 focus:bg-white'
        }`}
        {...props}
      />
    </div>
    {error && <p className="mt-1.5 text-xs text-red-500">⚠️ {error}</p>}
  </div>
);

const Signup = () => {
  const navigate  = useNavigate();
  const { loginUser } = useAuth();

  const [form,     setForm]     = useState(initialForm);
  const [errors,   setErrors]   = useState({});
  const [showPass, setShowPass] = useState(false);
  const [showConf, setShowConf] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [toast,    setToast]    = useState({ message: '', type: 'info' });

  const closeToast = () => setToast({ message: '', type: 'info' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())             errs.name = 'Full name is required.';
    if (!form.age || Number(form.age) < 18) errs.age = 'You must be at least 18 years old.';
    if (!/^\d{10}$/.test(form.mobile)) errs.mobile = 'Enter a valid 10-digit mobile number.';
    if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.address.trim())          errs.address = 'Address is required.';
    if (!/^\d{12}$/.test(form.aadharCardNumber)) errs.aadharCardNumber = 'Aadhaar must be exactly 12 digits.';
    if (form.password.length < 6)      errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const { name, age, mobile, email, address, aadharCardNumber, password } = form;
      const data = await signup({
        name,
        age: Number(age),
        mobile: Number(mobile),
        email,
        address,
        aadharCardNumber: Number(aadharCardNumber),
        password,
      });
      await loginUser(data.token);
      setToast({ message: 'Account created! Redirecting…', type: 'success' });
      setTimeout(() => navigate('/dashboard'), 1200);
    } catch (err) {
      let msg = 'Signup failed. Please try again.';
      if (!err.response) {
        msg = 'Cannot reach the server. Check your internet connection and try again.';
      } else if (err.response.status === 500) {
        msg =
          err.response.data?.error ||
          'Registration failed. This Aadhaar number or address may already be registered.';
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
      <div className="absolute top-10 right-10 w-64 h-64 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-float" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-float" style={{ animationDelay: '1.5s' }} />

      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <div className="page-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left onboarding & trust panel */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <Link to="/" className="inline-flex items-center gap-2.5 group mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-violet-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-200 group-hover:scale-110 transition-all duration-200">
                <Vote className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">Vote<span className="text-violet-600">Secure</span></span>
            </Link>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-indigo-950 mb-3 tracking-tight">
              Create your account ✨
            </h1>
            <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Register once with your Aadhaar number to participate in secure, transparent digital elections.
            </p>

            <div className="hidden lg:block space-y-3.5 max-w-md">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-violet-100 shadow-sm flex items-start gap-3">
                <div className="w-9 h-9 bg-violet-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-indigo-950">Quick Voter Verification</h3>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">Must be 18+ with a valid 12-digit Aadhaar number.</p>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-blue-100 shadow-sm flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-indigo-950">Privacy Guaranteed</h3>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">Passwords are encrypted with bcrypt and Aadhaar is never exposed.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right signup form card */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-violet-100 shadow-xl shadow-violet-100/50 p-6 sm:p-8 max-w-2xl mx-auto lg:ml-auto lg:mr-0">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Full Name"
                    icon={User}
                    name="name"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={form.name}
                    onChange={handleChange}
                    error={errors.name}
                    autoComplete="name"
                  />
                  <InputField
                    label="Email Address"
                    icon={Mail}
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    error={errors.email}
                    autoComplete="email"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Age"
                    icon={Calendar}
                    name="age"
                    type="number"
                    placeholder="18"
                    min="18"
                    max="120"
                    value={form.age}
                    onChange={handleChange}
                    error={errors.age}
                  />
                  <InputField
                    label="Mobile Number"
                    icon={Phone}
                    name="mobile"
                    type="tel"
                    placeholder="10-digit number"
                    value={form.mobile}
                    onChange={handleChange}
                    error={errors.mobile}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <InputField
                    label="Aadhaar Card Number"
                    icon={CreditCard}
                    name="aadharCardNumber"
                    type="text"
                    inputMode="numeric"
                    maxLength={12}
                    placeholder="12-digit Aadhaar number"
                    value={form.aadharCardNumber}
                    onChange={handleChange}
                    error={errors.aadharCardNumber}
                  />
                  <InputField
                    label="Residential Address"
                    icon={MapPin}
                    name="address"
                    type="text"
                    placeholder="Your full address"
                    value={form.address}
                    onChange={handleChange}
                    error={errors.address}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-violet-100 rounded-lg flex items-center justify-center">
                        <Lock className="w-3 h-3 text-violet-600" />
                      </div>
                      <input
                        name="password"
                        type={showPass ? 'text' : 'password'}
                        placeholder="Min 6 characters"
                        value={form.password}
                        onChange={handleChange}
                        autoComplete="new-password"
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
                    {errors.password && <p className="mt-1.5 text-xs text-red-500">⚠️ {errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Confirm Password</label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 bg-violet-100 rounded-lg flex items-center justify-center">
                        <Lock className="w-3 h-3 text-violet-600" />
                      </div>
                      <input
                        name="confirmPassword"
                        type={showConf ? 'text' : 'password'}
                        placeholder="Repeat your password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        autoComplete="new-password"
                        className={`w-full pl-11 pr-11 py-3 border-2 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-200 ${errors.confirmPassword ? 'border-red-300 bg-red-50 focus:border-red-400' : 'border-violet-100 bg-violet-50/50 hover:border-violet-200 focus:border-violet-400 focus:bg-white'}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConf(!showConf)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-violet-600 transition-colors"
                      >
                        {showConf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="mt-1.5 text-xs text-red-500">⚠️ {errors.confirmPassword}</p>}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-bold rounded-2xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-violet-200 hover:shadow-xl hover:shadow-violet-200 hover:scale-[1.02] active:scale-[0.98] text-base mt-2"
                >
                  {loading ? (
                    <><span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating account…</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> Create Account</>
                  )}
                </button>
              </form>

              <p className="mt-5 text-center text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="text-violet-600 font-bold hover:text-purple-600 transition-colors">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
