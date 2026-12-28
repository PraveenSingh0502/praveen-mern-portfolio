import { useState } from 'react';
import { Loader2, Pencil, Plus, Trash2, X } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../api/api';

const EMPTY_FORM = {
  role: '',
  company: '',
  location: 'Indore, India',
  period: '',
  description: '',
  highlights: '',
  current: false,
  order: 0,
};

const ExperienceManager = ({ experiences, onRefresh }) => {
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
  };

  const openEdit = (exp) => {
    setEditing(exp);
    setForm({
      role: exp.role || '',
      company: exp.company || '',
      location: exp.location || '',
      period: exp.period || '',
      description: exp.description || '',
      highlights: Array.isArray(exp.highlights) ? exp.highlights.join('\n') : '',
      current: Boolean(exp.current),
      order: exp.order ?? 0,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        order: Number(form.order) || 0,
      };
      if (editing) {
        await api.put(`/experiences/${editing._id}`, payload);
        toast.success('Experience updated.');
      } else {
        await api.post('/experiences', payload);
        toast.success('Experience added.');
      }
      setShowForm(false);
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to save experience.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (exp) => {
    if (!window.confirm(`Delete "${exp.role} at ${exp.company}"?`)) return;
    try {
      await api.delete(`/experiences/${exp._id}`);
      toast.success('Experience deleted.');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to delete experience.'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Work Experience Timeline</h2>
          <p className="text-xs text-slate-400">
            Manage roles displayed on your public portfolio timeline.
          </p>
        </div>
        <button type="button" onClick={openCreate} className="btn-primary">
          <Plus className="h-4 w-4" />
          Add Experience
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card space-y-4 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white">
              {editing ? 'Edit Experience' : 'Add Experience'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Role / Title *"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
              className="input-dark"
            />
            <input
              type="text"
              placeholder="Company *"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              required
              className="input-dark"
            />
            <input
              type="text"
              placeholder="Period (e.g. May 2025 – Present) *"
              value={form.period}
              onChange={(e) => setForm({ ...form, period: e.target.value })}
              required
              className="input-dark"
            />
            <input
              type="text"
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-dark"
            />
          </div>

          <textarea
            rows={2}
            placeholder="Role summary description *"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
            className="input-dark resize-none"
          />

          <textarea
            rows={3}
            placeholder="Key highlights (one bullet per line)"
            value={form.highlights}
            onChange={(e) => setForm({ ...form, highlights: e.target.value })}
            className="input-dark resize-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-200">
              <input
                type="checkbox"
                checked={form.current}
                onChange={(e) => setForm({ ...form, current: e.target.checked })}
                className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-500"
              />
              Current role
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Order:</span>
              <input
                type="number"
                value={form.order}
                onChange={(e) => setForm({ ...form, order: e.target.value })}
                className="input-dark w-20 py-1.5 text-center"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              Save
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {experiences.map((exp) => (
          <div key={exp._id} className="glass-card flex flex-wrap items-start justify-between gap-4 p-5">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-white">{exp.role}</h3>
                {exp.current && (
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Current
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-indigo-300">
                {exp.company} · <span className="text-slate-400">{exp.period}</span>
              </p>
              <p className="mt-2 max-w-2xl text-xs text-slate-400">{exp.description}</p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => openEdit(exp)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-400/50"
              >
                <Pencil className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(exp)}
                className="inline-flex items-center gap-1 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceManager;
