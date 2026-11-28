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
const rankBg      = ['bg-yellow-50 border-yellow-200', 'bg-slate-50 border-slate-200', 'bg-orange-50 border-orange-200'];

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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              <BarChart2 className="w-6 h-6 text-blue-600" />
              Election Results
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Results sorted by vote count · {totalVotes} total vote{totalVotes !== 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={fetchResults}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-xl border border-blue-200 transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 col-span-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Total Votes</div>
            <div className="text-3xl font-extrabold text-slate-800">{totalVotes}</div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 col-span-1">
            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">Candidates</div>
            <div className="text-3xl font-extrabold text-slate-800">{results.length}</div>
          </div>
          {results[0] && (
            <div className="bg-yellow-50 rounded-2xl border border-yellow-200 shadow-sm p-5 col-span-2 sm:col-span-1">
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
          <div className="space-y-4">
            {results.map((result, index) => {
              const pct = totalVotes > 0 ? Math.round((result.count / totalVotes) * 100) : 0;
              return (
                <div
                  key={result.name + result.party}
                  className={`bg-white rounded-2xl border shadow-sm p-5 ${index < 3 ? rankBg[index] : 'border-slate-200'}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm flex-shrink-0">
                        {index < 3 ? (
                          <Trophy className={`w-5 h-5 ${medalColors[index]}`} />
                        ) : (
                          `#${index + 1}`
                        )}
                      </div>
                      <div>
                        <div className="font-bold text-slate-800">{result.name}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{result.party}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-extrabold text-slate-800">{result.count}</div>
                      <div className="text-xs text-slate-500">vote{result.count !== 1 ? 's' : ''} · {pct}%</div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all duration-500"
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
