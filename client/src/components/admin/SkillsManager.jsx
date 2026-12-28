import { useState } from 'react';
import { Loader2, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../api/api';
import { SKILL_CATEGORIES } from '../../data/fallbackData';

const SkillsManager = ({ skills, onRefresh }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(SKILL_CATEGORIES[0]);
  const [icon, setIcon] = useState('Code2');
  const [saving, setSaving] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      await api.post('/skills', { name: name.trim(), category, icon: icon.trim() || 'Code2' });
      toast.success(`Added ${name.trim()}.`);
      setName('');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to add skill.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (skill) => {
    try {
      await api.delete(`/skills/${skill._id}`);
      toast.success(`Removed ${skill.name}.`);
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to delete skill.'));
    }
  };

  return (
    <div className="space-y-6">
      {/* Add Skill Bar */}
      <form onSubmit={handleAdd} className="glass-card p-5">
        <h2 className="mb-3 text-base font-bold text-white">Add Technical Skill</h2>
        <div className="grid gap-3 sm:grid-cols-12">
          <input
            type="text"
            placeholder="Skill name (e.g. Docker)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input-dark sm:col-span-4"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="input-dark sm:col-span-4"
          >
            {SKILL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Lucide icon (e.g. Cloud)"
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            className="input-dark sm:col-span-2"
          />
          <button type="submit" disabled={saving} className="btn-primary sm:col-span-2">
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Add
          </button>
        </div>
      </form>

      {/* Skills grouped by category */}
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_CATEGORIES.map((cat) => {
          const items = skills.filter((s) => s.category === cat);
          return (
            <div key={cat} className="glass-card p-5">
              <h3 className="mb-3 text-sm font-bold text-white">
                {cat} <span className="text-slate-500">({items.length})</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill._id}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {skill.name}
                    <button
                      type="button"
                      onClick={() => handleDelete(skill)}
                      aria-label={`Delete ${skill.name}`}
                      className="text-slate-500 transition-colors hover:text-rose-400"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </span>
                ))}
                {items.length === 0 && (
                  <p className="text-xs text-slate-500">No skills in this category.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsManager;
