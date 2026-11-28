/**
 * CandidateCard – displays one candidate with optional vote button.
 */
import { User, Flag, Calendar, CheckCircle2, Loader2 } from 'lucide-react';

const CandidateCard = ({
  candidate,
  hasVoted,         // global: has the current user already cast their vote?
  votedForId,       // ID of candidate this user voted for (from profile)
  onVote,           // async fn(candidateId)
  voting,           // set of candidateIDs currently being voted on
  showVoteButton = true,
}) => {
  const isVotingThis = voting?.has(candidate._id);
  const isVotedForThis = votedForId === candidate._id;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Card header */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-5">
        <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center mb-3 backdrop-blur-sm">
          <User className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-white font-bold text-lg leading-tight">{candidate.name}</h3>
        <div className="flex items-center gap-1.5 mt-1">
          <Flag className="w-3.5 h-3.5 text-blue-200" />
          <span className="text-blue-100 text-sm font-medium">{candidate.party}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-5">
        {candidate.age && (
          <div className="flex items-center gap-2 text-slate-600 text-sm mb-4">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Age: {candidate.age}</span>
          </div>
        )}

        {candidate.voteCount !== undefined && (
          <div className="flex items-center justify-between bg-slate-50 rounded-xl px-4 py-2.5 mb-4">
            <span className="text-slate-500 text-xs font-medium uppercase tracking-wide">Votes received</span>
            <span className="text-slate-800 font-bold text-lg">{candidate.voteCount ?? 0}</span>
          </div>
        )}

        {showVoteButton && (
          <>
            {isVotedForThis ? (
              <div className="flex items-center gap-2 justify-center bg-green-50 text-green-700 rounded-xl px-4 py-2.5 font-medium text-sm border border-green-200">
                <CheckCircle2 className="w-4 h-4" />
                You voted for this candidate
              </div>
            ) : hasVoted ? (
              <div className="text-center text-slate-400 text-sm py-2">
                Vote already cast
              </div>
            ) : (
              <button
                onClick={() => onVote(candidate._id)}
                disabled={isVotingThis || hasVoted}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors disabled:opacity-60 disabled:cursor-not-allowed text-sm"
              >
                {isVotingThis ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Submitting…</>
                ) : (
                  'Cast Vote'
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
