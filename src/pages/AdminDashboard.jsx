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
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <h3 className="font-bold text-slate-800 text-lg">{isEdit ? 'Edit Candidate' : 'Add New Candidate'}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {[
            { label: 'Full Name',  key: 'name',  type: 'text',   placeholder: 'e.g. Narendra Modi' },
            { label: 'Party',      key: 'party', type: 'text',   placeholder: 'e.g. BJP' },
            { label: 'Age',        key: 'age',   type: 'number', placeholder: '45' },
          ].map(({ label, key, type, placeholder }) => (
            <div key={key}>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => { setForm((f) => ({ ...f, [key]: e.target.value })); setErrors((er) => ({ ...er, [key]: '' })); }}
                placeholder={placeholder}
                min={type === 'number' ? 1 : undefined}
                className={`w-full px-3 py-2.5 border rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${errors[key] ? 'border-red-400 bg-red-50' : 'border-slate-300 hover:border-slate-400'}`}
              />
              {errors[key] && <p className="mt-1 text-xs text-red-600">{errors[key]}</p>}
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors text-sm">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2 text-sm">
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
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm border border-slate-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-red-600" />
        </div>
        <div>
          <h3 className="font-bold text-slate-800">Delete Candidate?</h3>
          <p className="text-xs text-slate-500 mt-0.5">This action cannot be undone.</p>
        </div>
      </div>
      <p className="text-sm text-slate-600 mb-5">
        Are you sure you want to delete <strong>{name}</strong> from the election?
      </p>
      <div className="flex gap-3">
        <button onClick={onCancel} className="flex-1 py-2.5 border border-slate-300 text-slate-700 font-medium rounded-xl hover:bg-slate-50 transition-colors text-sm">Cancel</button>
        <button onClick={onConfirm} disabled={loading} className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2 text-sm">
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
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <Toast message={toast.message} type={toast.type} onClose={closeToast} />

      {/* Modals */}
      {modal === 'add' && <CandidateModal onSave={handleAdd} onClose={() => setModal(null)} loading={saving} />}
      {modal && modal !== 'add' && <CandidateModal initial={modal} onSave={handleUpdate} onClose={() => setModal(null)} loading={saving} />}
      {deleteTarget && <ConfirmDelete name={deleteTarget.name} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleting} />}

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield className="w-5 h-5 text-blue-600" />
              <h1 className="text-2xl font-bold text-slate-800">Admin Dashboard</h1>
            </div>
            <p className="text-slate-500 text-sm">Welcome, {profile?.name || 'Admin'}. Manage the election from here.</p>
          </div>
          <div className="flex gap-3">
            <button onClick={fetchAll} disabled={loading} className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl border border-slate-300 transition-colors">
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            <button onClick={() => setModal('add')} className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-colors shadow-sm text-sm">
              <Plus className="w-4 h-4" /> Add Candidate
            </button>
          </div>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center"><Users className="w-5 h-5 text-blue-600" /></div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Candidates</p>
              <p className="text-2xl font-extrabold text-slate-800">{candidates.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="w-11 h-11 bg-purple-50 rounded-xl flex items-center justify-center"><BarChart2 className="w-5 h-5 text-purple-600" /></div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Total Votes Cast</p>
              <p className="text-2xl font-extrabold text-slate-800">{totalVotes}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex items-center gap-4">
            <div className="w-11 h-11 bg-green-50 rounded-xl flex items-center justify-center"><Shield className="w-5 h-5 text-green-600" /></div>
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Your Role</p>
              <p className="text-sm font-bold text-green-600 mt-0.5 capitalize">Administrator</p>
            </div>
          </div>
        </div>

        {/* Candidates table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="font-bold text-slate-800">Candidates</h2>
            <span className="text-xs text-slate-500 bg-slate-100 rounded-lg px-2 py-1">{candidates.length} total</span>
          </div>

          {loading ? (
            <LoadingSpinner message="Loading candidates…" />
          ) : candidates.length === 0 ? (
            <EmptyState icon={Users} title="No candidates added yet" description="Click 'Add Candidate' to add the first candidate to the election." />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">#</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Name</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Party</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Age</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Votes</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {candidates.map((c, i) => (
                    <tr key={c._id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-slate-400 font-medium">{i + 1}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{c.name}</td>
                      <td className="px-6 py-4 text-slate-600">{c.party}</td>
                      <td className="px-6 py-4 text-slate-600">{c.age}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
                          {getCount(c.name)} votes
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setModal(c)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 hover:bg-blue-50 rounded-lg border border-blue-200 transition-colors"
                          >
                            <Pencil className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            onClick={() => setDeleteTarget(c)}
                            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg border border-red-200 transition-colors"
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
