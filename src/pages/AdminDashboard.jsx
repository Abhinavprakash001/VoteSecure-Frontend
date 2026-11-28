/**
 * AdminDashboard – admin-only page.
 * Features: list candidates, add candidate, edit candidate, delete candidate (with confirmation).
 * Uses: GET /candidate/candidate, POST /candidate/candidate, PUT /candidate/:id, DELETE /candidate/:id
 */
import { useEffect, useState, useCallback } from 'react';
import {
  Plus, Pencil, Trash2, Shield, Users, BarChart2,
  X, Save, AlertTriangle, Loader2, RefreshCw
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import {
  getCandidates,
  addCandidate,
  updateCandidate,
  deleteCandidate,
  getVoteCounts,
} from '../services/candidateService';

/* ── Form modal (Add / Edit) ───────────────────────────────────────────── */
const CandidateModal = ({ initial, onSave, onClose, loading }) => {
  const isEdit = !!initial;
  const [form, setForm] = useState({ name: initial?.name || '', party: initial?.party || '', age: initial?.age || '' });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())             e.name  = 'Name is required.';
    if (!form.party.trim())            e.party = 'Party is required.';
    if (!form.age || Number(form.age) < 1) e.age = 'Enter a valid age.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    onSave({ name: form.name.trim(), party: form.party.trim(), age: Number(form.age) });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md border border-violet-100">
        <div className="flex items-center justify-between px-6 py-4 border-b border-violet-100">
          <h3 className="font-bold text-gray-800 text-lg">{isEdit ? 'Edit Candidate' : 'Add New Candidate'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-xl text-gray-400 hover:bg-violet-50 transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {[
            { label: 'Full Name', key: 'name',  type: 'text',   placeholder: 'e.g. Narendra Modi' },
            { label: 'Party',     key: 'party', type: 'text',   placeholder: 'e.g. BJP' },
            { label: 'Age',       key: 'age',   type: 'number', placeholder: '45' },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setErrors((er) => ({ ...er, [key]: '' })); }}
                placeholder={placeholder}
                min={type === 'number' ? 1 : undefined}
                className={`w-full px-3 py-2.5 border-2 rounded-2xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0 transition-all duration-200 ${errors[key] ? 'border-red-300 bg-red-50 focus:border-red-400' : 'border-violet-100 bg-violet-50/50 hover:border-violet-200 focus:border-violet-400 focus:bg-white'}`}
              />
              {errors[key] && <p className="mt-1 text-xs text-red-500">⚠️ {errors[key]}</p>}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border-2 border-violet-100 text-gray-600 font-semibold rounded-2xl hover:bg-violet-50 transition-all duration-200 text-sm">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-2xl transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2 text-sm shadow-md">
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving…</> : <><Save className="w-4 h-4" /> {isEdit ? 'Update' : 'Add'}</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

/* ── Confirm delete dialog ─────────────────────────────────────────────── */
const ConfirmDelete = ({ name, onConfirm, onCancel, loading }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm border border-violet-100 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 bg-red-100 rounded-2xl flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <h3 className="font-bold text-gray-800">Delete Candidate?</h3>
          <p className="text-xs text-gray-400 mt-0.5">This action cannot be undone.</p>
        </div>
      </div>
      <p className="text-sm text-gray-600 mb-5">
        Are you sure you want to delete <strong>{name}</strong> from the election?
      </p>
      <div className="flex gap-3">
        <button onClick={onCancel} className="flex-1 py-2.5 border-2 border-violet-100 text-gray-600 font-semibold rounded-2xl hover:bg-violet-50 transition-all duration-200 text-sm">Cancel</button>
        <button onClick={onConfirm} disabled={loading} className="flex-1 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 hover:from-red-600 hover:to-rose-600 text-white font-semibold rounded-2xl transition-all duration-200 disabled:opacity-60 flex items-center justify-center gap-2 text-sm shadow-md">
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Deleting…</> : <><Trash2 className="w-4 h-4" /> Delete</>}
        </button>
      </div>
    </div>
  </div>
);

/* ── Main AdminDashboard ────────────────────────────────────────────────── */
const AdminDashboard = () => {
  const { profile } = useAuth();
  const [candidates,   setCandidates]   = useState([]);
  const [voteCounts,   setVoteCounts]   = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [modal,        setModal]        = useState(null);   // null | 'add' | candidateObj
  const [deleteTarget, setDeleteTarget] = useState(null);   // null | candidateObj
  const [saving,       setSaving]       = useState(false);
  const [deleting,     setDeleting]     = useState(false);
  const [toast,        setToast]        = useState({ message: '', type: 'info' });

  const closeToast = () => setToast({ message: '', type: 'info' });

  const totalVotes = voteCounts.reduce((s, v) => s + (v.count || 0), 0);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const [cands, counts] = await Promise.all([getCandidates(), getVoteCounts()]);
      setCandidates(cands);
      setVoteCounts(counts);
    } catch {
      setToast({ message: 'Failed to load data. Please refresh.', type: 'error' });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  /* Vote count lookup for a candidate by name (counts API does not return _id) */
  const getCount = (name) => {
    const found = voteCounts.find((v) => v.name === name);
    return found?.count ?? 0;
  };

  /* ── Add candidate ── */
  const handleAdd = async (data) => {
    setSaving(true);
    try {
      await addCandidate(data);
      setToast({ message: `${data.name} added successfully.`, type: 'success' });
      setModal(null);
      await fetchAll();
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Failed to add candidate.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  /* ── Edit candidate ── */
  const handleUpdate = async (data) => {
    if (!modal?._id) return;
    setSaving(true);
    try {
      await updateCandidate(modal._id, data);
      setToast({ message: `${data.name} updated successfully.`, type: 'success' });
      setModal(null);
      await fetchAll();
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Failed to update candidate.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  /* ── Delete candidate ── */
  const handleDelete = async () => {
    if (!deleteTarget?._id) return;
    setDeleting(true);
    try {
      await deleteCandidate(deleteTarget._id);
      setToast({ message: `${deleteTarget.name} deleted.`, type: 'success' });
      setDeleteTarget(null);
      await fetchAll();
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'Failed to delete candidate.', type: 'error' });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-violet-50/50">
      <Navbar />
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      {/* Modals */}
      {modal === 'add' && <CandidateModal onSave={handleAdd} onClose={() => setModal(null)} loading={saving} />}
      {modal && modal !== 'add' && <CandidateModal initial={modal} onSave={handleUpdate} onClose={() => setModal(null)} loading={saving} />}
      {deleteTarget && <ConfirmDelete name={deleteTarget.name} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />}

      <main className="flex-1 page-container py-8 sm:py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2.5 mb-1">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-extrabold text-gray-900">Admin Dashboard</h1>
            </div>
            <p className="text-gray-500 text-sm ml-0.5">Welcome, {profile?.name || 'Admin'}. Manage the election from here.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchAll}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-violet-50 rounded-xl border border-violet-200 transition-all duration-200 disabled:opacity-60"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button
              onClick={() => setModal('add')}
              className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-violet-200 hover:scale-[1.02] text-sm"
            >
              <Plus className="w-4 h-4" /> Add Candidate
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Total Candidates</p>
              <p className="text-2xl font-extrabold text-gray-800">{candidates.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 bg-violet-50 rounded-xl flex items-center justify-center">
              <BarChart2 className="w-5 h-5 text-violet-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Total Votes Cast</p>
              <p className="text-2xl font-extrabold text-gray-800">{totalVotes}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-violet-100 shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Your Role</p>
              <p className="text-sm font-bold text-emerald-600 mt-0.5 capitalize">Administrator</p>
            </div>
          </div>
        </div>

        {/* Candidates table */}
        <div className="bg-white rounded-3xl border border-violet-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-violet-100 flex items-center justify-between">
            <h2 className="font-bold text-gray-800 text-lg">Candidates</h2>
            <span className="text-xs text-violet-600 bg-violet-50 border border-violet-100 rounded-xl px-3 py-1 font-semibold">{candidates.length} total</span>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading candidates…" />
          ) : candidates.length === 0 ? (
            <EmptyState icon={Users} title="No candidates added yet" description="Click 'Add Candidate' to add the first candidate to the election." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-violet-50/70 border-b border-violet-100">
                    <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">#</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Name</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Party</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Age</th>
                    <th className="text-left px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Votes</th>
                    <th className="text-right px-6 py-3 text-xs font-bold text-gray-400 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-violet-50">
                  {candidates.map((c, i) => (
                    <tr key={c._id} className="hover:bg-violet-50/40 transition-colors">
                      <td className="px-6 py-4 text-gray-400 font-medium">{i + 1}</td>
                      <td className="px-6 py-4 font-bold text-gray-800">{c.name}</td>
                      <td className="px-6 py-4 text-gray-500">{c.party}</td>
                      <td className="px-6 py-4 text-gray-500">{c.age}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-violet-50 text-violet-700 text-xs font-bold px-2.5 py-1 rounded-full border border-violet-100">
                          {getCount(c.name)} votes
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setModal(c)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-violet-600 hover:bg-violet-50 rounded-xl border border-violet-200 transition-all duration-200"
                          >
                            <Pencil className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            onClick={() => setDeleteTarget(c)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50 rounded-xl border border-red-200 transition-all duration-200"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboard;
