/**
 * Footer – site-wide footer component.
 */
import { Vote, Shield, Lock, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
              <Vote className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">VoteSecure</span>
          </div>
          <p className="text-sm leading-relaxed">
            A secure, transparent and modern online voting platform built for
            the digital age. Every vote counts.
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors">Login</Link></li>
            <li><Link to="/signup" className="hover:text-white transition-colors">Register</Link></li>
            <li><Link to="/results" className="hover:text-white transition-colors">Results</Link></li>
          </ul>
        </div>

        {/* Trust badges */}
        <div>
          <h4 className="text-white font-semibold mb-4">Security</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Shield className="w-4 h-4 text-blue-400" /> JWT-secured authentication</li>
            <li className="flex items-center gap-2"><Lock className="w-4 h-4 text-blue-400" /> Encrypted passwords (bcrypt)</li>
            <li className="flex items-center gap-2"><Globe className="w-4 h-4 text-blue-400" /> One vote per registered voter</li>
          </ul>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-slate-800 text-center text-xs">
        © {new Date().getFullYear()} VoteSecure. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
