/**
 * CandidateCard – displays one candidate with optional vote button and profile action.
 */
import { User, Flag, Calendar, CheckCircle2, Loader2, Sparkles, ArrowRight } from 'lucide-react';

const CandidateCard = ({
  candidate,
  hasVoted,
  votedForId,
  onVote,
  voting,
  showVoteButton = true,
  showVoteCount = true,
  onViewProfile,
}) => {
  const isVotingThis = voting?.has(candidate._id);
  const isVotedForThis = votedForId === candidate._id;
  const photoUrl = candidate.photo || candidate.image || candidate.avatar;
  const intro = candidate.manifesto || candidate.introduction || candidate.bio;

  return (
    <div className="bg-white rounded-3xl border border-violet-100 shadow-sm hover:shadow-xl hover:shadow-violet-100/80 hover:-translate-y-1 transition-all duration-300 overflow-hidden group flex flex-col h-full">
      {/* Card header */}
      <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 p-6 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
        <div className="absolute -bottom-6 -left-2 w-16 h-16 bg-white/5 rounded-full" />

        <div className="relative flex items-center gap-4">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={candidate.name}
              className="w-16 h-16 rounded-2xl object-cover border-2 border-white/40 shadow-md flex-shrink-0 bg-white/10"
            />
          ) : (
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30 flex-shrink-0">
              <User className="w-8 h-8 text-white" />
            </div>
          )}

          <div className="min-w-0">
            <h3 className="text-white font-bold text-xl leading-tight truncate">{candidate.name}</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <Flag className="w-3.5 h-3.5 text-blue-200 flex-shrink-0" />
              <span className="text-purple-100 text-sm font-medium truncate">{candidate.party}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3">
          {candidate.age !== undefined && candidate.age !== null && (
            <div className="flex items-center gap-2 text-gray-600 text-sm bg-gradient-to-r from-violet-50 to-blue-50/70 rounded-xl px-3.5 py-2 border border-violet-100/70">
              <Calendar className="w-4 h-4 text-violet-500 flex-shrink-0" />
              <span>Age: <span className="font-semibold text-gray-800">{candidate.age}</span></span>
            </div>
          )}

          {intro && (
            <p className="text-gray-600 text-sm leading-relaxed line-clamp-3">
              {intro}
            </p>
          )}

          {showVoteCount && candidate.voteCount !== undefined && (
            <div className="flex items-center justify-between bg-violet-50 rounded-xl px-4 py-3 border border-violet-100">
              <span className="text-violet-500 text-xs font-semibold uppercase tracking-wide">Votes received</span>
              <span className="text-violet-700 font-extrabold text-xl">{candidate.voteCount ?? 0}</span>
            </div>
          )}
        </div>

        <div className="space-y-2.5 pt-1">
          {onViewProfile && (
            <button
              type="button"
              onClick={() => onViewProfile(candidate)}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-violet-50 to-blue-50 hover:from-violet-100 hover:to-blue-100 text-violet-700 font-semibold rounded-2xl border border-violet-200/80 transition-all duration-200 text-sm group/btn"
            >
              View Profile
              <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
            </button>
          )}

          {showVoteButton && (
            <>
              {isVotedForThis ? (
                <div className="flex items-center gap-2 justify-center bg-emerald-50 text-emerald-700 rounded-2xl px-4 py-3 font-semibold text-sm border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4" />
                  You voted for this candidate
                </div>
              ) : hasVoted ? (
                <div className="text-center text-gray-400 text-sm py-2.5 bg-gray-50 rounded-2xl">
                  Vote already cast
                </div>
              ) : (
                <button
                  onClick={() => onVote(candidate._id)}
                  disabled={isVotingThis || hasVoted}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-2xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed text-sm shadow-md hover:shadow-lg hover:shadow-violet-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  {isVotingThis ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> Cast Your Vote</>
                  )}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateCard;
