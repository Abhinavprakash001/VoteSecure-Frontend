/**
 * CandidateCard – displays one candidate with optional vote button.
 */
import { User, Flag, Calendar, CheckCircle2, Loader2, Sparkles } from 'lucide-react';

const CandidateCard = ({
  candidate,
  hasVoted,
  votedForId,
  onVote,
  voting,
  showVoteButton = true,
}) => {
  const isVotingThis = voting?.has(candidate._id);
  const isVotedForThis = votedForId === candidate._id;

  return (
    <div className="bg-white rounded-3xl border border-violet-100 shadow-sm hover:shadow-xl hover:shadow-violet-100 hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
      {/* Card header */}
      <div className="bg-gradient-to-br from-violet-500 via-purple-500 to-indigo-600 p-6 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
        <div className="absolute -bottom-6 -left-2 w-16 h-16 bg-white/5 rounded-full" />

        <div className="relative">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-3 backdrop-blur-sm border border-white/30">
            <User className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-white font-bold text-xl leading-tight">{candidate.name}</h3>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Flag className="w-3.5 h-3.5 text-purple-200" />
            <span className="text-purple-100 text-sm font-medium">{candidate.party}</span>
          </div>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        {candidate.age && (
          <div className="flex items-center gap-2 text-gray-500 text-sm mb-4 bg-violet-50 rounded-xl px-3 py-2">
            <Calendar className="w-4 h-4 text-violet-400" />
            <span>Age: <span className="font-semibold text-gray-700">{candidate.age}</span></span>
          </div>
        )}

        {candidate.voteCount !== undefined && (
          <div className="flex items-center justify-between bg-violet-50 rounded-xl px-4 py-3 mb-4 border border-violet-100">
            <span className="text-violet-500 text-xs font-semibold uppercase tracking-wide">Votes received</span>
            <span className="text-violet-700 font-extrabold text-xl">{candidate.voteCount ?? 0}</span>
          </div>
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
  );
};

export default CandidateCard;
