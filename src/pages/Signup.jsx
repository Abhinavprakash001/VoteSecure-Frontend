/**
 * Signup page – new voter registration.
 * Fields match the backend User schema exactly.
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Vote, User, Phone, Mail, MapPin, CreditCard, Lock, Calendar } from 'lucide-react';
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
    <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Icon className="w-4 h-4" />
        </div>
      )}
      <input
        className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-3 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition ${
          error ? 'border-red-400 bg-red-50' : 'border-slate-300 bg-white hover:border-slate-400'
        }`}
        {...props}
      />
    </div>
    {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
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
      // Distinguish between network/CORS errors and backend validation errors
      let msg = 'Signup failed. Please try again.';
      if (!err.response) {
        // No response = network error or CORS block
        msg = 'Cannot reach the server. Check your internet connection and try again.';
      } else if (err.response.status === 500) {
        // Backend 500 often means duplicate Aadhaar or address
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-start justify-center py-10 px-4">
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 group mb-6">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow group-hover:bg-blue-700 transition-colors">
              <Vote className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">VoteSecure</span>
          </Link>
          <h1 className="text-2xl font-bold text-slate-800">Create your account</h1>
          <p className="text-slate-500 text-sm mt-1">Register to participate in the election</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">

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

            <div className="grid grid-cols-2 gap-4">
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

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.password ? 'border-red-400 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  name="confirmPassword"
                  type={showConf ? 'text' : 'password'}
                  placeholder="Re-enter password"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  className={`w-full pl-9 pr-10 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors.confirmPassword ? 'border-red-400 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
                />
                <button type="button" onClick={() => setShowConf(!showConf)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                  {showConf ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Creating account…</>
                ) : 'Create Account'}
              </button>
            </div>
          </form>

          <p className="mt-5 text-center text-sm text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">Sign in</Link>
          </p>
        </div>

        <p className="mt-4 text-center text-xs text-slate-400 px-4">
          Your Aadhaar information is used only for identity verification and is never displayed or shared.
        </p>
      </div>
    </div>
  );
};

export default Signup;
