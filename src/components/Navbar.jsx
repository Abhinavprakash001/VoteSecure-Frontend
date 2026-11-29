/**
 * Navbar – top navigation bar.
 * Displays different links depending on auth state and role.
 */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Vote, Menu, X, LogOut, User, LayoutDashboard, BarChart2, Shield, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { token, user, profile, logoutUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
    setMobileOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (path) =>
    `flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? 'bg-violet-100 text-violet-700'
        : 'text-gray-600 hover:text-violet-700 hover:bg-violet-50'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-violet-100 shadow-sm">
      <div className="page-container">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-600 to-purple-600 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-violet-200 group-hover:scale-105 transition-all duration-200">
              <Vote className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800 tracking-tight">
              Vote<span className="text-violet-600">Secure</span>
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {!token && (
              <>
                <Link to="/" className={navLinkClass('/')}>Home</Link>
                <Link to="/candidates" className={navLinkClass('/candidates')}>
                  <Users className="w-4 h-4" /> Candidates
                </Link>
                <Link to="/login" className={navLinkClass('/login')}>Login</Link>
                <Link to="/signup" className="ml-2 inline-flex items-center gap-1.5 px-5 py-2 bg-gradient-to-r from-violet-600 to-purple-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-violet-200 hover:scale-105 transition-all duration-200 shadow-sm">
                  Sign Up
                </Link>
              </>
            )}

            {token && user?.role === 'voter' && (
              <>
                <Link to="/dashboard" className={navLinkClass('/dashboard')}>
                  <LayoutDashboard className="w-4 h-4" /> Dashboard
                </Link>
                <Link to="/candidates" className={navLinkClass('/candidates')}>
                  <Users className="w-4 h-4" /> Candidates
                </Link>
                <Link to="/results" className={navLinkClass('/results')}>
                  <BarChart2 className="w-4 h-4" /> Results
                </Link>
              </>
            )}

            {token && user?.role === 'admin' && (
              <>
                <Link to="/admin" className={navLinkClass('/admin')}>
                  <Shield className="w-4 h-4" /> Admin
                </Link>
                <Link to="/candidates" className={navLinkClass('/candidates')}>
                  <Users className="w-4 h-4" /> Candidates
                </Link>
                <Link to="/results" className={navLinkClass('/results')}>
                  <BarChart2 className="w-4 h-4" /> Results
                </Link>
              </>
            )}

            {token && (
              <div className="flex items-center gap-2 ml-2 pl-2 border-l border-violet-100">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-violet-50 rounded-xl">
                  <div className="w-7 h-7 bg-gradient-to-br from-violet-400 to-purple-500 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 max-w-[120px] truncate">
                    {profile?.name || 'User'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-violet-50 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-violet-100 bg-white/95 backdrop-blur-sm px-4 py-3 space-y-1 animate-in">
          {!token && (
            <>
              <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Home</Link>
              <Link to="/candidates" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Candidates</Link>
              <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Login</Link>
              <Link to="/signup" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white font-semibold text-center mt-2">Sign Up</Link>
            </>
          )}
          {token && user?.role === 'voter' && (
            <>
              <Link to="/dashboard" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Dashboard</Link>
              <Link to="/candidates" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Candidates</Link>
              <Link to="/results" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Results</Link>
            </>
          )}
          {token && user?.role === 'admin' && (
            <>
              <Link to="/admin" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Admin</Link>
              <Link to="/candidates" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Candidates</Link>
              <Link to="/results" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-gray-700 hover:bg-violet-50 font-medium">Results</Link>
            </>
          )}
          {token && (
            <button onClick={handleLogout} className="w-full text-left px-3 py-2 rounded-xl text-red-500 hover:bg-red-50 font-medium mt-1">
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
