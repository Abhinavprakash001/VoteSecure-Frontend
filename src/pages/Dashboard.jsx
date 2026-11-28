/**
 * Voter Dashboard – the main page after a voter logs in.
 * Shows profile summary, voting status and all candidate cards.
 */
import { useEffect, useState, useCallback } from 'react';
import { CheckCircle2, Users, Vote, AlertCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CandidateCard from '../components/CandidateCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import { getCandidates, voteForCandidate } from '../services/candidateService';

const Dashboard = () => {
  const { profile, refreshProfile } = useAuth();

  const [candidates, setCandidates] = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [voting,     setVoting]     = useState(new Set());
  const [toast,      setToast]      = useState({ message: '', type: 'info' });

  const closeToast = () => setToast({ message: '', type: 'info' });

  const fetchCandidates = useCallback(async () => {
    try {
      const data = await getCandidates();
      setCandidates(data);
    } catch {
      setToast({ message: 'Failed to load candidates. Please refresh.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const handleVote = async (candidateId) => {
    if (profile?.isVoted) return;

    setVoting((prev) => new Set(prev).add(candidateId));
    try {
      await voteForCandidate(candidateId);
      setToast({ message: '🎉 Your vote has been recorded successfully!', type: 'success' });
      // Refresh profile so isVoted becomes true
      await refreshProfile();
      // Re-fetch candidates to get updated voteCount
      await fetchCandidates();
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not cast vote. Please try again.';
      setToast({ message: msg, type: 'error' });
    } finally {
      setVoting((prev) => { const s = new Set(prev); s.delete(candidateId); return s; });
    }
  };

  const hasVoted = !!profile?.isVoted;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Welcome bar */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">
            Welcome back, {profile?.name?.split(' ')[0] || 'Voter'} 👋
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Review the candidates below and cast your vote.
          </p>
        </div>

        {/* Status cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
              <Vote className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Voting Status</p>
              <p className={`text-sm font-bold mt-0.5 ${hasVoted ? 'text-green-600' : 'text-amber-600'}`}>
                {hasVoted ? 'Vote Submitted' : 'Yet to Vote'}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Candidates</p>
              <p className="text-sm font-bold text-slate-800 mt-0.5">{candidates.length}</p>
            </div>
          </div>

          <div className={`rounded-2xl border shadow-sm p-5 flex items-center gap-4 ${hasVoted ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${hasVoted ? 'bg-green-100' : 'bg-amber-100'}`}>
              {hasVoted
                ? <CheckCircle2 className="w-5 h-5 text-green-600" />
                : <AlertCircle className="w-5 h-5 text-amber-600" />
              }
            </div>
            <div>
              <p className={`text-xs font-medium uppercase tracking-wide ${hasVoted ? 'text-green-700' : 'text-amber-700'}`}>Your Vote</p>
              <p className={`text-sm font-bold mt-0.5 ${hasVoted ? 'text-green-700' : 'text-amber-700'}`}>
                {hasVoted ? 'Successfully cast' : 'Not cast yet'}
              </p>
            </div>
          </div>
        </div>

        {/* Already voted banner */}
        {hasVoted && (
          <div className="mb-8 flex items-center gap-3 bg-green-50 border border-green-200 rounded-2xl px-5 py-4">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <div>
              <p className="text-green-800 font-semibold text-sm">Thank you for voting!</p>
              <p className="text-green-600 text-xs mt-0.5">Your vote has been securely recorded. You cannot vote again.</p>
            </div>
          </div>
        )}

        {/* Candidates section */}
        <h2 className="text-lg font-bold text-slate-800 mb-5">
          Candidates <span className="text-slate-400 font-normal text-base">({candidates.length})</span>
        </h2>

        {loading ? (
          <LoadingSpinner message="Loading candidates…" />
        ) : candidates.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No candidates yet"
            description="Candidates will appear here once the election administrator adds them."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidates.map((c) => (
              <CandidateCard
                key={c._id}
                candidate={c}
                hasVoted={hasVoted}
                onVote={handleVote}
                voting={voting}
                showVoteButton={true}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
