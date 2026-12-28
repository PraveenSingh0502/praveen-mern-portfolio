import { useEffect, useRef, useState } from 'react';
import { Camera, FileText, KeyRound, Loader2, Save, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../api/api';

const ProfileManager = ({ profile, onRefresh }) => {
  const fileInputRef = useRef(null);
  const [form, setForm] = useState({
    name: '',
    role: '',
    yearsExperience: '3+',
    typingRoles: '',
    location: '',
    availability: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    linkedinUrl: '',
    githubUrl: '',
    resumeUrl: '',
    summary: '',
  });
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [updatingPassword, setUpdatingPassword] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || '',
        role: profile.role || '',
        yearsExperience: profile.yearsExperience || '3+',
        typingRoles: Array.isArray(profile.typingRoles)
          ? profile.typingRoles.join('\n')
          : '',
        location: profile.location || '',
        availability: profile.availability || '',
        email: profile.email || '',
        phone: profile.phone || '',
        whatsappNumber: profile.whatsappNumber || '',
        linkedinUrl: profile.linkedinUrl || '',
        githubUrl: profile.githubUrl || '',
        resumeUrl: profile.resumeUrl || '',
        summary: profile.summary || '',
      });
    }
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put('/profile', form);
      toast.success('Profile & resume settings saved!');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to save profile.'));
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    setUploadingAvatar(true);
    try {
      await api.post('/profile/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Profile photo uploaded to Cloudinary!');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to upload profile photo.'));
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAvatarDelete = async () => {
    if (!window.confirm('Remove current profile photo?')) return;
    setUploadingAvatar(true);
    try {
      await api.delete('/profile/avatar');
      toast.success('Profile photo removed.');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to remove profile photo.'));
    } finally {
      setUploadingAvatar(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }
    if (passwords.newPassword.length < 6) {
      toast.error('New password must be at least 6 characters.');
      return;
    }

    setUpdatingPassword(true);
    try {
      await api.put('/auth/password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      toast.success('Admin password updated!');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to update password.'));
    } finally {
      setUpdatingPassword(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Profile Form */}
      <form onSubmit={handleSave} className="glass-card space-y-5 p-6 sm:p-7 lg:col-span-8">
        <div>
          <h2 className="text-lg font-bold text-white">Profile &amp; Resume Details</h2>
          <p className="text-xs text-slate-400">
            Update your resume PDF link, bio, typing roles, and social profiles anytime.
          </p>
        </div>

        {/* Highlighted Resume PDF Link */}
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-4">
          <label className="mb-1.5 flex items-center gap-2 text-xs font-semibold text-cyan-300">
            <FileText className="h-4 w-4" />
            Resume PDF Link (Google Drive / Cloudinary / Direct URL)
          </label>
          <input
            type="url"
            value={form.resumeUrl}
            onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })}
            placeholder="https://drive.google.com/file/d/.../view"
            className="input-dark"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Full Name</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Primary Role / Title
            </label>
            <input
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Years Experience
            </label>
            <input
              type="text"
              value={form.yearsExperience}
              onChange={(e) => setForm({ ...form, yearsExperience: e.target.value })}
              placeholder="3+"
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Location</label>
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              Availability Badge
            </label>
            <input
              type="text"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">
              WhatsApp Number (digits only)
            </label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              placeholder="917067760463"
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">LinkedIn URL</label>
            <input
              type="url"
              value={form.linkedinUrl}
              onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
              className="input-dark"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-slate-300">GitHub URL</label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
              placeholder="https://github.com/your-username"
              className="input-dark"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            Summary / About
          </label>
          <textarea
            rows={4}
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="input-dark resize-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-slate-300">
            Hero Typing Roles (one per line)
          </label>
          <textarea
            rows={4}
            value={form.typingRoles}
            onChange={(e) => setForm({ ...form, typingRoles: e.target.value })}
            className="input-dark font-mono text-xs resize-none"
          />
        </div>

        <button type="submit" disabled={saving} className="btn-primary px-7 py-2.5">
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              Save Profile Changes
            </>
          )}
        </button>
      </form>

      {/* Side Column: Avatar Upload & Password */}
      <div className="space-y-6 lg:col-span-4">
        {/* Profile Photo */}
        <div className="glass-card p-6">
          <h3 className="text-base font-bold text-white">Profile Photo</h3>
          <p className="mt-1 text-xs text-slate-400">
            Uploaded securely to Cloudinary with automatic face-centered cropping.
          </p>

          <div className="mt-5 flex flex-col items-center gap-4">
            {profile?.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="h-28 w-28 rounded-2xl border border-cyan-500/40 object-cover shadow-lg"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 text-2xl font-bold text-cyan-300">
                PS
              </div>
            )}

            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                disabled={uploadingAvatar}
                onClick={() => fileInputRef.current?.click()}
                className="btn-secondary py-2 text-xs"
              >
                {uploadingAvatar ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Camera className="h-3.5 w-3.5 text-cyan-400" />
                )}
                {profile?.avatarUrl ? 'Change Photo' : 'Upload Photo'}
              </button>
              {profile?.avatarUrl && (
                <button
                  type="button"
                  disabled={uploadingAvatar}
                  onClick={handleAvatarDelete}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Remove
                </button>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleAvatarUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* Password Change */}
        <form onSubmit={handlePasswordChange} className="glass-card space-y-3.5 p-6">
          <h3 className="flex items-center gap-2 text-base font-bold text-white">
            <KeyRound className="h-4 w-4 text-indigo-400" />
            Change Admin Password
          </h3>
          <input
            type="password"
            value={passwords.currentPassword}
            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
            placeholder="Current password"
            required
            className="input-dark"
          />
          <input
            type="password"
            value={passwords.newPassword}
            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
            placeholder="New password (min 6 chars)"
            required
            className="input-dark"
          />
          <input
            type="password"
            value={passwords.confirmPassword}
            onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
            placeholder="Confirm new password"
            required
            className="input-dark"
          />
          <button
            type="submit"
            disabled={updatingPassword}
            className="btn-secondary w-full py-2.5 text-xs"
          >
            {updatingPassword ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Updating...
              </>
            ) : (
              'Update Password'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProfileManager;
