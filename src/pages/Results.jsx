/**
 * Results page – live election results.
 * Uses GET /candidate/vote/count (requires auth).
 * Returns sorted array of { name, party, count }.
 */
import { useEffect, useState } from 'react';
import { BarChart2, Trophy, Users, RefreshCw } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import { getVoteCounts } from '../services/candidateService';

const medalColors = ['text-yellow-500', 'text-slate-400', 'text-orange-400'];
const rankBg      = [
  'bg-yellow-50 border-yellow-200',
  'bg-slate-50 border-slate-200',
  'bg-orange-50 border-orange-200',
];

const Results = () => {
  const [results,  setResults]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [toast,    setToast]    = useState({ message: '', type: 'info' });

  const closeToast = () => setToast({ message: '', type: 'info' });

  const totalVotes = results.reduce((sum, r) => sum + (r.count || 0), 0);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const data = await getVoteCounts();
      setResults(data);
    } catch (err) {
      const msg = err.response?.status === 401
        ? 'Please log in to view results.'
        : 'Failed to load results.';
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchResults(); }, []);

  const getBarWidth = (count) => {
    if (totalVotes === 0) return '0%';
    return `${Math.round((count / totalVotes) * 100)}%`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-violet-50/50">
      <Navbar />
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <main className="flex-1 page-container py-8 sm:py-10">

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 flex items-center gap-2.5">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                <BarChart2 className="w-5 h-5 text-white" />
              </div>
              Election Results
            </h1>
            <p className="text-gray-500 text-sm mt-2 ml-0.5">
              Results sorted by vote count · {totalVotes} total vote{totalVotes !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={fetchResults}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-violet-600 hover:bg-violet-50 rounded-xl border border-violet-200 transition-all duration-200 disabled:opacity-60 hover:border-violet-300"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-5">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Total Votes</div>
            <div className="text-3xl font-extrabold text-gray-800">{totalVotes}</div>
          </div>
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-5">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">Candidates</div>
            <div className="text-3xl font-extrabold text-gray-800">{results.length}</div>
          </div>
          {results[0] && (
            <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-2xl border border-yellow-200 shadow-sm p-5 col-span-2 sm:col-span-1">
              <div className="text-xs font-semibold text-yellow-700 uppercase tracking-wide mb-1 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> Leading
              </div>
              <div className="text-lg font-bold text-yellow-800 truncate">{results[0].name}</div>
              <div className="text-xs text-yellow-600 mt-0.5">{results[0].party} · {results[0].count} votes</div>
            </div>
          )}
        </div>

        {/* Results list */}
        {loading ? (
          <LoadingSpinner message="Loading results…" />
        ) : results.length === 0 ? (
          <EmptyState icon={Users} title="No votes recorded yet" description="Results will appear here once voting begins." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {results.map((result, index) => {
              const pct = totalVotes > 0 ? Math.round((result.count / totalVotes) * 100) : 0;
              const isTop3 = index < 3;
              return (
                <div
                  key={result.name + result.party}
                  className={`bg-white rounded-2xl border shadow-sm p-5 hover:shadow-md transition-all duration-200 ${isTop3 ? rankBg[index] : 'border-violet-100'}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${isTop3 ? 'bg-white/70' : 'bg-violet-50'}`}>
                        {isTop3 ? (
                          <Trophy className={`w-5 h-5 ${medalColors[index]}`} />
                        ) : (
                          <span className="text-gray-400 text-xs font-bold">#{index + 1}</span>
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{result.name}</div>
                        <div className="text-xs text-gray-500 mt-0.5">{result.party}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-extrabold text-gray-800">{result.count}</div>
                      <div className="text-xs text-gray-400">vote{result.count !== 1 ? 's' : ''} · {pct}%</div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-violet-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-700"
                      style={{ width: getBarWidth(result.count) }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Results;
