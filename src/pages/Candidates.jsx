/**
 * Candidates – public page displaying all registered election candidates.
 * Accessible without authentication; fetches dynamically from GET /candidate/candidate.
 */
import { useEffect, useState, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Users, Search, RefreshCw, AlertCircle, Vote, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CandidateCard from '../components/CandidateCard';
import CandidateProfileModal from '../components/CandidateProfileModal';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { getCandidates } from '../services/candidateService';
import { useAuth } from '../context/AuthContext';

const Candidates = () => {
  const { token, user } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParty, setSelectedParty] = useState('All');
  const [selectedCandidate, setSelectedCandidate] = useState(null);

  const fetchCandidates = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getCandidates();
      setCandidates(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load candidates right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getCandidates();
        if (!cancelled) {
          setCandidates(Array.isArray(data) ? data : []);
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || 'Unable to load candidates right now. Please try again.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const parties = useMemo(() => {
    const unique = Array.from(new Set(candidates.map((c) => c.party).filter(Boolean)));
    return ['All', ...unique];
  }, [candidates]);

  const filteredCandidates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return candidates.filter((c) => {
      const matchesParty = selectedParty === 'All' || c.party === selectedParty;
      const matchesQuery =
        !q ||
        c.name?.toLowerCase().includes(q) ||
        c.party?.toLowerCase().includes(q);
      return matchesParty && matchesQuery;
    });
  }, [candidates, searchQuery, selectedParty]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-violet-50/60 via-white to-blue-50/40">
      <Navbar />

      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 py-12 sm:py-16">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative page-container flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 text-white text-xs font-bold uppercase tracking-widest rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Public Election Directory
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3">
              Election Candidates
            </h1>
            <p className="text-purple-100 text-base sm:text-lg leading-relaxed">
              Explore all registered candidates, review their party affiliations and public profiles, and log in when you are ready to vote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={fetchCandidates}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/15 hover:bg-white/25 text-white text-sm font-semibold rounded-2xl border border-white/25 backdrop-blur-sm transition-all duration-200 disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh List
            </button>
            <Link
              to={token ? (user?.role === 'admin' ? '/admin' : '/dashboard') : '/login'}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-violet-700 hover:bg-violet-50 text-sm font-bold rounded-2xl shadow-lg transition-all duration-200"
            >
              <Vote className="w-4 h-4" />
              {token ? (user?.role === 'admin' ? 'Admin Panel' : 'Vote Now') : 'Login to Vote'}
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 page-container py-8 sm:py-12">
        {/* Search & Filter Controls */}
        {!loading && !error && candidates.length > 0 && (
          <div className="bg-white rounded-3xl border border-violet-100 shadow-sm p-4 sm:p-5 mb-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-violet-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by candidate name or party…"
                  aria-label="Search candidates"
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-violet-100 bg-violet-50/40 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-400 focus:bg-white transition-all"
                />
              </div>
              <div className="text-sm text-gray-500 font-medium">
                Showing <span className="font-bold text-indigo-950">{filteredCandidates.length}</span> of{' '}
                <span className="font-bold text-indigo-950">{candidates.length}</span> candidate{candidates.length !== 1 ? 's' : ''}
              </div>
            </div>

            {parties.length > 2 && (
              <div className="flex flex-wrap gap-2">
                {parties.map((party) => {
                  const active = selectedParty === party;
                  return (
                    <button
                      key={party}
                      type="button"
                      onClick={() => setSelectedParty(party)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
                        active
                          ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white border-transparent shadow-sm'
                          : 'bg-violet-50/70 text-gray-600 border-violet-100 hover:bg-violet-100 hover:text-violet-700'
                      }`}
                    >
                      {party}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Content States */}
        {loading ? (
          <LoadingSpinner message="Loading candidates…" />
        ) : error ? (
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-red-100 shadow-sm p-8 text-center my-8">
            <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-7 h-7 text-red-500" />
            </div>
            <h2 className="text-lg font-bold text-gray-800 mb-2">Could not load candidates</h2>
            <p className="text-sm text-gray-500 mb-6">{error}</p>
            <button
              type="button"
              onClick={fetchCandidates}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-sm font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          </div>
        ) : candidates.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No candidates registered yet"
            description="Candidates will appear here automatically as soon as the election administrator adds them."
          />
        ) : filteredCandidates.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matching candidates"
            description="Try clearing your search or selecting a different party filter."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCandidates.map((candidate) => (
              <CandidateCard
                key={candidate._id}
                candidate={candidate}
                showVoteButton={false}
                showVoteCount={false}
                onViewProfile={setSelectedCandidate}
              />
            ))}
          </div>
        )}

        {/* Bottom Voting CTA for logged-out visitors */}
        {!token && !loading && (
          <div className="mt-14 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-700 rounded-3xl p-7 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl shadow-violet-200/60">
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-extrabold mb-2">Ready to cast your vote?</h2>
              <p className="text-purple-100 text-sm sm:text-base max-w-xl">
                Browsing candidates is open to everyone. Sign in or create your voter account to participate in the election.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
              <Link
                to="/login"
                className="px-6 py-3 bg-white text-violet-700 font-bold rounded-2xl hover:bg-violet-50 transition-all text-sm shadow-md inline-flex items-center gap-2"
              >
                Login to Vote <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/signup"
                className="px-6 py-3 border-2 border-white/40 text-white font-semibold rounded-2xl hover:bg-white/10 transition-all text-sm"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />

      <CandidateProfileModal
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </div>
  );
};

export default Candidates;
