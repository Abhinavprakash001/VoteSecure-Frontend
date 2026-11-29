/**
 * Footer – site-wide footer component.
 */
import { Vote, Shield, Lock, Globe, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="bg-gradient-to-br from-indigo-950 via-violet-950 to-purple-950 text-violet-300">
    <div className="page-container py-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <Vote className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-lg">Vote<span className="text-violet-400">Secure</span></span>
          </div>
          <p className="text-sm leading-relaxed text-violet-400">
            A secure, transparent and modern online voting platform built for
            the digital age. Every voice matters, every vote counts.
          </p>
          <div className="flex items-center gap-1.5 mt-4 text-xs text-violet-500">
            <Heart className="w-3.5 h-3.5 text-violet-500" />
            Built with care for democracy
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Home</Link></li>
            <li><Link to="/candidates" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Candidates</Link></li>
            <li><Link to="/login" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Login</Link></li>
            <li><Link to="/signup" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Register</Link></li>
            <li><Link to="/results" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Results</Link></li>
          </ul>
        </div>

        {/* Trust badges */}
        <div>
          <h4 className="text-white font-semibold mb-5">Security</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-violet-800/50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-3.5 h-3.5 text-violet-400" />
              </div>
              JWT-secured authentication
            </li>
            <li className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-violet-800/50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Lock className="w-3.5 h-3.5 text-violet-400" />
              </div>
              Encrypted passwords (bcrypt)
            </li>
            <li className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-violet-800/50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-3.5 h-3.5 text-violet-400" />
              </div>
              One vote per registered voter
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-6 border-t border-violet-900 text-center text-xs text-violet-600">
        © {new Date().getFullYear()} VoteSecure. All rights reserved. Making democracy accessible.
      </div>
    </div>
  </footer>
);

export default Footer;
