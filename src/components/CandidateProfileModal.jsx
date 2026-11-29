/**
 * CandidateProfileModal – public modal displaying a candidate's available details.
 */
import { Link } from 'react-router-dom';
import { X, User, Flag, Calendar, FileText, Vote, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CandidateProfileModal = ({ candidate, onClose }) => {
  const { token, user } = useAuth();

  if (!candidate) return null;

  const photoUrl = candidate.photo || candidate.image || candidate.avatar;
  const intro = candidate.manifesto || candidate.introduction || candidate.bio;

  const voteLink = token
    ? user?.role === 'admin'
      ? '/admin'
      : '/dashboard'
    : '/login';

  const voteLabel = token
    ? user?.role === 'admin'
      ? 'Open Admin Dashboard'
      : 'Go to Dashboard to Vote'
    : 'Login to Vote';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/45 backdrop-blur-sm px-4 py-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-profile-title"
    >
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-violet-100 overflow-hidden animate-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-6 sm:p-7 relative overflow-hidden">
          <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full" />
          <div className="absolute -bottom-8 -left-4 w-24 h-24 bg-blue-300/10 rounded-full" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute top-4 right-4 p-2 rounded-xl bg-white/15 hover:bg-white/25 text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="relative flex items-center gap-4 pr-8">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={candidate.name}
                className="w-20 h-20 rounded-2xl object-cover border-2 border-white/40 shadow-lg flex-shrink-0 bg-white/10"
              />
            ) : (
              <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30 flex-shrink-0">
                <User className="w-10 h-10 text-white" />
              </div>
            )}

            <div className="min-w-0">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-blue-100 bg-white/15 px-3 py-0.5 rounded-full mb-2">
                Candidate Profile
              </span>
              <h3 id="candidate-profile-title" className="text-white font-extrabold text-2xl leading-tight">
                {candidate.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-1.5 text-purple-100 text-sm font-medium">
                <Flag className="w-4 h-4 text-blue-200 flex-shrink-0" />
                <span>{candidate.party}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-violet-50/80 border border-violet-100 rounded-2xl p-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-violet-500 mb-1 flex items-center gap-1.5">
                <Flag className="w-3.5 h-3.5" /> Party
              </div>
              <div className="text-gray-800 font-bold text-sm">{candidate.party}</div>
            </div>

            {candidate.age !== undefined && candidate.age !== null && (
              <div className="bg-blue-50/80 border border-blue-100 rounded-2xl p-4">
                <div className="text-xs font-semibold uppercase tracking-wide text-blue-500 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> Age
                </div>
                <div className="text-gray-800 font-bold text-sm">{candidate.age} years</div>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-violet-50/50 to-blue-50/50 border border-violet-100 rounded-2xl p-4">
            <div className="text-xs font-semibold uppercase tracking-wide text-indigo-500 mb-1.5 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Manifesto &amp; Introduction
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              {intro || `${candidate.name} is an officially registered candidate representing ${candidate.party} in this election.`}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="sm:w-1/3 py-3 px-4 border-2 border-violet-100 text-gray-600 font-semibold rounded-2xl hover:bg-violet-50 transition-colors text-sm"
            >
              Close
            </button>
            <Link
              to={voteLink}
              onClick={onClose}
              className="sm:w-2/3 py-3 px-5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-semibold rounded-2xl transition-all duration-200 flex items-center justify-center gap-2 text-sm shadow-md hover:shadow-lg hover:shadow-violet-200"
            >
              <Vote className="w-4 h-4" />
              {voteLabel}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateProfileModal;
