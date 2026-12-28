import { useState } from 'react';
import { Check, Mail, MailOpen, Reply, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { getErrorMessage } from '../../api/api';

const MessagesManager = ({ messages, onRefresh }) => {
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'unread' ? messages.filter((msg) => !msg.read) : messages;

  const toggleRead = async (msg) => {
    try {
      await api.patch(`/messages/${msg._id}/read`, { read: !msg.read });
      toast.success(msg.read ? 'Marked as unread' : 'Marked as read');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to update message status.'));
    }
  };

  const handleDelete = async (msg) => {
    if (!window.confirm(`Delete message from "${msg.name}"?`)) return;
    try {
      await api.delete(`/messages/${msg._id}`);
      toast.success('Message deleted.');
      onRefresh();
    } catch (error) {
      toast.error(getErrorMessage(error, 'Failed to delete message.'));
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Contact Messages</h2>
          <p className="text-xs text-slate-400">
            Inquiries submitted via your public portfolio contact form.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
              filter === 'all'
                ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200'
                : 'border-slate-800 bg-slate-900 text-slate-400'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold ${
              filter === 'unread'
                ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200'
                : 'border-slate-800 bg-slate-900 text-slate-400'
            }`}
          >
            Unread ({messages.filter((m) => !m.read).length})
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center text-sm text-slate-400">
          <Mail className="mx-auto mb-3 h-8 w-8 text-slate-600" />
          No {filter === 'unread' ? 'unread ' : ''}messages found.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((msg) => (
            <div
              key={msg._id}
              className={`glass-card p-5 transition-colors ${
                !msg.read ? 'border-cyan-500/40 bg-slate-900/80' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    {!msg.read && (
                      <span className="h-2 w-2 rounded-full bg-cyan-400" title="Unread" />
                    )}
                    <h3 className="text-base font-bold text-white">{msg.subject}</h3>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    From <span className="font-semibold text-slate-200">{msg.name}</span> (
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-cyan-400 hover:underline"
                    >
                      {msg.email}
                    </a>
                    ) · {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:bg-cyan-500/20"
                  >
                    <Reply className="h-3.5 w-3.5" />
                    Reply
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200 hover:text-white"
                  >
                    {msg.read ? (
                      <>
                        <MailOpen className="h-3.5 w-3.5" />
                        Mark Unread
                      </>
                    ) : (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        Mark Read
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/20"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-wrap rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-300">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessagesManager;
